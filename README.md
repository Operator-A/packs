# OPERATOR community jobs

Jobs that people share with everyone on [OPERATOR](https://github.com/Operator-A/Operator). Each one is a JSON
file in `jobs/`. One gets in only through a pull request that passes OPERATOR's own checks and that a
maintainer merges.

Department and agent packs used to live here in `packs/`. OPERATOR moved from agents to jobs (decided 2026-12-13), so
it no longer reads packs and the folder was removed. A business that added a pack earlier keeps what it added.

Skills used to live here in `skills/`. OPERATOR removed skills (decided 2026-12-22), so it no longer reads them and the
folder was removed.

## What holds for every job

- OPERATOR reads this repo at most once an hour and checks every job again with the same code before offering it.
  One that fails is left out and never offered.
- `index.json` lists each job with the sha256 of its file. OPERATOR only offers one whose file matches that
  hash, so what it offers is exactly what was reviewed. Its `packs` list stays empty.
- OPERATOR never writes to this repo. Sharing means you open the pull request yourself.

After a merge, the **index** workflow adds the file to `index.json` with its sha256, the day it was merged and its pull
request, and commits that to `main`. Run `node scripts/index.mjs` to build the index yourself.

## Jobs

A job is a map of steps (a model, a tool action, code or you) that OPERATOR runs in order. Jobs live in `jobs/`, one
JSON file each, and show in the job library on **New job** with a **Community** chip and the author's name. A job is
words only: it has no doers, teammates or schedule, and using one opens the job editor. Nothing is granted until the
business's owner saves the map, and every tool action in it still starts at Ask me.

To share one:

1. In OPERATOR, open the job and choose **Export** under **Share this job**. Set `author` to the name you want shown and
   replace any word that names your business. Give it a short `id` (lowercase letters, digits and dashes) and name the
   file `<id>.json`.
2. Here on GitHub, choose **Add file → Upload files**, put it in `jobs/` and start a pull request.
3. The **pack-check** check runs OPERATOR's own job checks: the shape, the caps (20 steps, a title of 80 characters, a
   blurb of 200, why 400), a budget above $0 and no more than a run's starting budget, only tools, models and actions
   any business could use, steps that read as a valid map, and no email address, phone number or link anywhere.
4. A maintainer reads every step, then merges it or says what to change. They check that nothing names a real business
   or person, and that no step asks a model to work around an approval, invent facts or contact people on its own.

To ship a newer version, upload the file again with a higher `version`.

## License

Jobs are shared under AGPL-3.0-only, the license each file names.
