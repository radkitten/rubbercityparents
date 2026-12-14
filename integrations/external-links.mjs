import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// After build: every link to another website opens in a new tab.
// Links within rubbercityparents.org, mailto: and tel: are left alone.
const OWN = /^https?:\/\/(www\.)?rubbercityparents\.org/i;

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function externalLinks() {
  return {
    name: 'external-links-new-tab',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let files = 0, links = 0;
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const out = html.replace(/<a\s([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/gi, (m, before, href, after) => {
            if (OWN.test(href) || /\starget=/.test(before + after)) return m;
            links++;
            return `<a ${before}href="${href}"${after} target="_blank" rel="noopener">`;
          });
          if (out !== html) { files++; await writeFile(file, out); }
        }
        logger.info(`opened ${links} external links in new tabs across ${files} pages`);
      },
    },
  };
}
