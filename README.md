# OPERATOR community packs

Department and agent packs, and skills, that people share with everyone on [OPERATOR](https://github.com/Operator-A/Operator).
Each pack is a JSON file in `packs/`. A pack gets in only through a pull request that passes OPERATOR's own pack
checks and that a maintainer merges. After that it shows under **Community** on the Packs page of every business on
OPERATOR, with its author's name.

## What holds for every pack

- OPERATOR reads this repo at most once an hour and checks every pack again with the same code before offering it.
  A pack that fails is left out and never offered.
- `index.json` lists each pack with the sha256 of its file. OPERATOR only offers a pack whose file matches that hash,
  so what runs is exactly what was reviewed.
- Adding a pack is the same install as a built-in pack. Every agent starts off duty, every chain starts off, and a
  pack never grants an action. Each send is still an approval card in OPERATOR.
- A business that adds a pack keeps a copy. If the pack later leaves this repo, that business keeps what it added.
- OPERATOR never writes to this repo. Sharing a pack means you open the pull request yourself.

## Share a pack

1. In OPERATOR, open the department (or agent) and choose **Export as a pack**. Replace each word that names your
   business, set the author name you want shown, and choose **Download .json**.
2. Here on GitHub, choose **Add file → Upload files**. Put the file in `packs/`, named `<id>.json` (the export
   already names it that way), and start a pull request. You don't need to edit `index.json`.
3. The **pack-check** check runs OPERATOR's own pack checks on your file: the same code that checks an upload. If
   something fails, it lists every reason. Fix the file and push it again.
4. A maintainer reads every instruction in the file, then merges it or says what to change.

To ship a newer version, upload the file again with a higher `version`. Businesses that added the older one are
offered the newer version in their department's settings; nothing changes until their owner takes it.

## What the checks look at

The checks run `npm run packs:community` from OPERATOR against this repo:

- The file is a department or agent pack that passes the same checks as a built-in pack: its shape, every agent's
  spec, the tools and widgets it names, budgets and layout.
- No links or web addresses in any text, no granted actions, and one department to a department pack.
- Its id isn't a built-in pack's, and it's listed in the index (built fresh for the pull request) with its sha256.

## What a maintainer looks at

The checks can't judge what an instruction asks an agent to do. Before merging, a maintainer reads every agent's job,
good result and playbook, and checks that:

- Nothing names a real business, person, email address or website.
- No instruction asks an agent to work around an approval, claim facts it can't know, or contact people on its own.
- The pull request changes only files in `packs/` (the check warns when it doesn't).

After a merge, the **index** workflow adds the pack to `index.json` with its sha256, the day it was merged and its pull
request, and commits that to `main`. Run `node scripts/index.mjs` to build the index yourself.

## Skills

A skill is a written way to do a task: a title, when to use it and the steps. Skills live in `skills/`, one JSON file
each, and show under **Community** on the Skills page's **Browse more** in every business on OPERATOR, with the author's
name. A skill is words only: it never gives an agent a tool or an action, and adding one puts it in a business's library
switched on for no agent. Its owner picks the agents.

To share one:

1. In OPERATOR, open the skill and choose **Export**. Set `author` to the name you want shown and replace any word that
   names your business. Give it a short `id` (lowercase letters, digits and dashes) and name the file `<id>.json`.
2. Here on GitHub, choose **Add file → Upload files**, put it in `skills/` and start a pull request.
3. The **pack-check** check runs OPERATOR's own skill checks: the shape, the caps (a title of 60 characters, when to use
   it 160, steps 4,000), Uses only tools agents can be given, and no email address, phone number or link anywhere.
4. A maintainer reads the steps, then merges it or says what to change. They check that nothing names a real business or
   person, and that no step asks an agent to work around an approval, invent facts or contact people on its own.

To ship a newer version, upload the file again with a higher `version`. A business that added the older one is offered
the newer version on the skill's page with what changed; nothing changes until its owner takes it.

## License

Packs and skills are shared under AGPL-3.0-only, the license each file names.
