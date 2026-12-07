---
name: upload-slides
description: >-
  Uploads dissertation, thesis or conference presentation slides (or posters' companion
  decks) to the lab's Google Drive slides folder as YYYY-Venue-Firstname_Lastname.pdf
  and sets slidesUrl on the thesis or paper entry. Use when the user provides slides for
  a dissertation, thesis or paper. For weekly seminar slides use add-seminar instead.
---

# Upload presentation slides

**Drive folder:** [slides for dissertations and conference presentations](https://drive.google.com/drive/folders/1bc3zHsFBO8Xni5MaWt2eRuvYjAFixe4G)

**Filename:** `YYYY-Venue-Firstname_Lastname.pdf`

- **YYYY** — year of the defense or presentation.
- **Venue** — `Dissertation` for a PhD dissertation; the conference or workshop abbreviation for a talk (`ACL`, `SIGDIAL`). For BS/MS theses recent files use `Thesis`.
- **Name** — the presenter.

Example: `2026-Dissertation-Sichang_Tu.pdf`

## Steps

1. Find the entry in `src/content/theses/` or `src/content/papers/`. Create it first if it does not exist.
2. Look through the deck before uploading. The file is shared as **anyone with the link** and linked from the public site, so tell the user about anything sensitive (patient or participant data, unreleased sponsor material) and confirm before uploading.
3. Upload and set `slidesUrl`:

   ```bash
   node scripts/upload-presentation-slides.mjs /path/to/deck.pdf \
     --year 2026 --venue Dissertation --presenter "Sichang Tu" \
     --entry src/content/theses/2026-phd-sichang-tu.md
   ```

   `--dry-run` prints the filename only. The script refuses to overwrite an existing file unless `--replace` is given; ask the user before using it.

4. Run `npm run check`.

The script needs `rclone` with a `gdrive` remote; see the setup notes in the **add-seminar** skill.
