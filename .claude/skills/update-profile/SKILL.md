---
name: update-profile
description: >-
  Refreshes Jinho Choi's profile page (src/content/people/jinho-choi.md), the
  lab director's main personal webpage, from the rest of the site and the CV. Use
  after adding or changing papers, news, people or theses, when roles or the CV
  change, or when the user says "update my page" or "update the profile".
---

# Update Jinho Choi's profile page

File: `src/content/people/jinho-choi.md`. It is Jinho's main webpage, so keep his
wording: change only what the facts require.

## Get the facts

```bash
python3 .claude/skills/update-profile/facts.py
```

For roles, degrees and talks, read the LaTeX source (`tex/`) in
`~/Library/CloudStorage/GoogleDrive-*/My Drive/work/agents/CV - Jinho Choi/`.

## Rules

- Third person ("Dr. **Jinho Choi**", then "he" or "Dr. Choi"), like other profiles.
- No email address on the page.
- Title is Associate Professor until Jinho or the CV says otherwise.
- Section order: intro, CV link, Research, Education, Students, Recent highlights,
  "Last updated" line. All section headers are `##`.
- Education stays in the page body, not in the frontmatter, so its header matches.

## Sections

- **Research:** the current and previous calendar year. Group every paper in that
  window into a few themes with a short linked phrase each, and state the years.
  Keep existing theme names unless the papers no longer fit them.
- **Students:** total, term ("between Fall 2014 and <current term>"), then one
  bullet each for PhD, Master's and Undergraduate with alumni and current counts
  and where alumni went. Take counts from `facts.py`; do not estimate.
- **Recent highlights:** the last 12 months, newest first, `**Mon YYYY:**`.
  Keynotes, invited talks, awards, service leadership, press and essays. Remove
  entries older than 12 months. The script lists news only; check the CV's press,
  keynote and leadership files, and https://jinhodchoi.substack.com, too.
- **Last updated:** today's date, only when something else changed.

## CV

If the CV changed, rebuild the public copy, which drops the phone number and
pending grants:

```bash
python3 scripts/build-public-cv.py ~/Library/CloudStorage/GoogleDrive-*/"My Drive/work/agents/CV - Jinho Choi"
```

## Finish

Run `npm run check` and `npm run build`, then tell the user what changed. Do not
commit or push unless asked: pushing to `main` publishes the site.
