# DSPRO Security Skills

[Português](README.md) · **English**

Open instructions that teach a coding agent (Claude Code, Codex, Cursor, Copilot, Gemini, OpenCode and others) to review a project's security and explain the result in plain language.

| Skill | What it does |
|---|---|
| [`qnrcs-review`](skills/qnrcs-review/SKILL.md) | Compares a project with the 43 minimum measures of the Basic level in Portugal's new cybersecurity law, and reports what to fix first |
| [`security-claims-check`](skills/security-claims-check/SKILL.md) | Looks for proof of every security and privacy promise on a website, and corrects the ones nobody can prove |

See a [sample report](examples/relatorio-exemplo.md) (in Portuguese) on a [fictional shop](examples/loja-exemplo/).

## Install

You need [Node.js](https://nodejs.org). The command asks which agents to install for:

```bash
npx skills add DSPROPT/dspro-security-skills
```

Without Node.js, copy the skill's folder into your agent's skills folder. For Claude Code that is `~/.claude/skills/`.

## Use

Open the project in your agent and ask, for example:

> Do a QNRCS review of this project.

> Check whether this site's security claims are true.

The QNRCS review only reads the project. It shows you what it found and changes nothing until you choose what to fix. The report is in European Portuguese unless you ask for another language.

### With reports from other tools

If you have a report from Bandit, Lynis, Vuls, testssl.sh, ZAP, Nmap or Greenbone OpenVAS, save it in the project folder, outside git. The review reads it, confirms each point and ties it to the right measure. See [the eight tools](skills/qnrcs-review/references/tools.md) and the rules for using them. The ones that scan live systems may only be used on your own, or with the owner's written permission.

For a deeper search for flaws in the code, the review also reads the report of [security-audit](https://github.com/cloudflare/security-audit-skill), an open skill by Cloudflare, and ties each confirmed flaw to a measure in the law.

## What it does not do

- **It does not certify.** This is an indicative review, not an audit or legal advice. The competent authority decides whether an entity is covered, and at which level.
- **It does not see everything.** Many measures are about people, contracts and records. Those stay "por avaliar" (not assessed), with the question to ask.
- **It can be wrong.** It is an AI agent reading files. Confirm each point before acting on it.
- **Only for projects you own**, or have the owner's permission to review.

Your agent sends what it reads to the provider of the AI model you use. Make sure you may do that before reviewing a client's project. Keep the report private: it is a list of weak points.

## The law, in short

- [Decreto-Lei n.º 125/2025](https://diariodarepublica.pt/dr/detalhe/decreto-lei/125-2025-962603401): Portugal's cybersecurity regime, which applies the NIS2 directive.
- [Regulamento n.º 756/2026](https://diariodarepublica.pt/dr/detalhe/regulamento/756-2026-1134399056): sets the minimum measures, required from June 2028 for covered entities.

The measures come from Annex III of the regulation, copied on 30 December 2026. The plain name of each measure and the choice of ten to treat first are DSPRO's. If anything differs, the official gazette prevails.

## Who made this

[DSPRO](https://www.dss-pro.pt), in Funchal, Madeira. Not affiliated with CNCS, Portugal's cybersecurity authority.

Found a mistake? Open an issue. If it is a security problem, write to geral@dss-pro.pt.

## Licence

[MIT](LICENSE). It does not cover the regulation's official text: laws and regulations have no copyright protection in Portugal (articles 3(1)(c) and 8 of the Copyright Code).
