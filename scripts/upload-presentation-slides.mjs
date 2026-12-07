/**
 * Upload dissertation / thesis / conference slides to Google Drive and set `slidesUrl`.
 *
 * Filename: YYYY-Venue-Firstname_Lastname.pdf  (e.g. 2026-Dissertation-Sichang_Tu.pdf)
 *
 * Target folder:
 *   https://drive.google.com/drive/folders/1bc3zHsFBO8Xni5MaWt2eRuvYjAFixe4G
 *
 * Usage:
 *   node scripts/upload-presentation-slides.mjs deck.pdf --year 2026 --venue Dissertation \
 *     --presenter "Sichang Tu" --entry src/content/theses/2026-phd-sichang-tu.md
 *
 * Options:
 *   --entry     Markdown file (thesis or paper) whose `slidesUrl` gets set
 *   --replace   Overwrite a file of the same name already in the folder
 *   --dry-run   Print the target filename only
 *
 * The upload is shared as "anyone with the link".
 * Requires rclone with a Drive remote (setup: .claude/skills/add-seminar/SKILL.md).
 * Env: RCLONE_REMOTE (default: gdrive)
 */
import { spawnSync } from 'child_process';
import fs from 'fs';
import { parseArgs } from 'util';

const FOLDER_ID = '1bc3zHsFBO8Xni5MaWt2eRuvYjAFixe4G';
const REMOTE = process.env.RCLONE_REMOTE?.trim() || 'gdrive';

function fail(message) {
	console.error(message);
	process.exit(1);
}

function rclone(...args) {
	const run = spawnSync('rclone', [...args, '--drive-root-folder-id', FOLDER_ID], {
		encoding: 'utf-8',
	});
	if (run.error) fail(`Could not run rclone: ${run.error.message}`);
	if (run.status !== 0) fail(`rclone ${args[0]} failed:\n${run.stderr.trim()}`);
	return run.stdout.trim();
}

function findInFolder(filename) {
	const files = JSON.parse(rclone('lsjson', `${REMOTE}:`, '--files-only'));
	return files.filter((file) => file.Name === filename);
}

/** Sets `slidesUrl` in the frontmatter, replacing any existing value. */
function withSlidesUrl(markdown, url) {
	const match = markdown.match(/^---\n([\s\S]*?\n)---\n/);
	if (!match) fail('Entry has no frontmatter');
	const line = `slidesUrl: "${url}"\n`;
	const frontmatter = /^slidesUrl:.*\n/m.test(match[1])
		? match[1].replace(/^slidesUrl:.*\n/m, line)
		: match[1] + line;
	return `---\n${frontmatter}---\n${markdown.slice(match[0].length)}`;
}

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		year: { type: 'string' },
		venue: { type: 'string' },
		presenter: { type: 'string' },
		entry: { type: 'string' },
		replace: { type: 'boolean' },
		'dry-run': { type: 'boolean' },
	},
});

const [slides] = positionals;
const { year, venue, presenter, entry } = values;
if (!slides || !/^\d{4}$/.test(year ?? '') || !venue?.trim() || !presenter?.trim()) {
	fail(
		'Usage: node scripts/upload-presentation-slides.mjs <slides.pdf> --year YYYY --venue NAME --presenter "Full Name" [--entry file.md] [--replace] [--dry-run]',
	);
}
if (!fs.existsSync(slides)) fail(`File not found: ${slides}`);
if (!slides.toLowerCase().endsWith('.pdf')) fail('Slides must be a .pdf file');
if (entry && !fs.existsSync(entry)) fail(`Entry not found: ${entry}`);

const names = presenter.trim().split(/\s+/);
const person = names.length > 1 ? `${names[0]}_${names.at(-1)}` : names[0];
const venuePart = venue.trim().replace(/[\s/-]+/g, '_');
const filename = `${year}-${venuePart}-${person}.pdf`;
console.log(`Target filename: ${filename}`);
if (values['dry-run']) process.exit(0);

if (findInFolder(filename).length > 0 && !values.replace) {
	fail(`${filename} is already in the folder. Pass --replace to overwrite it.`);
}

rclone('copyto', slides, `${REMOTE}:${filename}`);
// Creates the "anyone with the link" permission; its URL format differs from the site's.
rclone('link', `${REMOTE}:${filename}`);

const uploaded = findInFolder(filename);
if (uploaded.length !== 1) fail(`Expected one ${filename} in the folder, found ${uploaded.length}`);
const url = `https://drive.google.com/file/d/${uploaded[0].ID}/view?usp=sharing`;
console.log(`Uploaded: ${url}`);

if (entry) {
	fs.writeFileSync(entry, withSlidesUrl(fs.readFileSync(entry, 'utf-8'), url));
	console.log(`Set slidesUrl in ${entry}`);
}
