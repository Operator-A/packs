// Rebuilds index.json from the files in packs/, skills/ and jobs/: `node scripts/index.mjs`. Each line is a pack's (or skill's) id, kind, version and
// the sha256 of its file, so OPERATOR offers a pack only while its file is exactly what was reviewed. A line's
// "merged" date and "pr" number are kept while the file is unchanged. After a merge, the index workflow runs
// `node scripts/index.mjs --stamp <date> <pr>`, which puts that date and pull request on each new or changed line.
// `node scripts/index.mjs --check` changes nothing and fails when index.json isn't what it would write.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";

const check = process.argv.includes("--check");
const at = process.argv.indexOf("--stamp");
const stamp = at > 0 ? { merged: process.argv[at + 1], pr: Number(process.argv[at + 2]) } : null;
if (stamp && !/^\d{4}-\d{2}-\d{2}$/.test(stamp.merged ?? "")) { console.error("--stamp takes a date like 2026-11-20 and a pull request number"); process.exit(2); }
const old = existsSync("index.json") ? JSON.parse(readFileSync("index.json", "utf8")) : { packs: [] };
const problems = [];
/** One list: every .json file in `folder`, each a line with its sha256; merged and pr kept while the file is unchanged. */
function lines(folder, had, withKind) {
  if (!existsSync(folder)) return [];
  const prevs = new Map((had ?? []).map((e) => [e.id, e]));
  return readdirSync(folder).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const text = readFileSync(`${folder}/${f}`, "utf8");
    let p;
    try { p = JSON.parse(text); } catch { problems.push(`${folder}/${f} isn’t JSON`); return null; }
    if (`${p.id}.json` !== f) problems.push(`${folder}/${f}: its id is ${p.id}, so the file is ${folder}/${p.id}.json`);
    const line = withKind ? { id: p.id, kind: p.kind, version: p.version } : { id: p.id, version: p.version };
    line.sha256 = createHash("sha256").update(text, "utf8").digest("hex");
    const prev = prevs.get(p.id);
    const same = prev && prev.sha256 === line.sha256;
    if (same && prev.merged) line.merged = prev.merged;
    if (same && prev.pr) line.pr = prev.pr;
    // A line with no merge day yet is stamped too: a pull request may have listed its own file in index.json.
    if (stamp && !(same && prev.merged)) { line.merged = stamp.merged; if (Number.isInteger(stamp.pr) && stamp.pr > 0) line.pr = stamp.pr; }
    return line;
  }).filter(Boolean);
}
const packs = lines("packs", old.packs, true);
const skills = lines("skills", old.skills, false);
const jobs = lines("jobs", old.jobs, false);
const next = `${JSON.stringify({ packs, ...(skills.length ? { skills } : {}), ...(jobs.length ? { jobs } : {}) }, null, 2)}\n`;
if (problems.length) { console.error(problems.map((p) => `✕ ${p}`).join("\n")); process.exit(1); }
if (check) {
  if (readFileSync("index.json", "utf8") !== next) { console.error("✕ index.json is out of date. Run `node scripts/index.mjs` and commit it."); process.exit(1); }
  console.log(`index.json is up to date (${packs.length} pack${packs.length === 1 ? "" : "s"}, ${skills.length} skill${skills.length === 1 ? "" : "s"}, ${jobs.length} job${jobs.length === 1 ? "" : "s"})`);
} else {
  writeFileSync("index.json", next);
  console.log(`index.json written (${packs.length} pack${packs.length === 1 ? "" : "s"}, ${skills.length} skill${skills.length === 1 ? "" : "s"}, ${jobs.length} job${jobs.length === 1 ? "" : "s"})`);
}
