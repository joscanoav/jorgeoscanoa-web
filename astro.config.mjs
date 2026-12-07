import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';

function readFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`Artículo sin frontmatter: ${path.basename(filePath)}`);
  return match[1];
}

function getSlug(frontmatter, file) {
  const m = frontmatter.match(/^slug:\s*["']?([^"'\n]+)["']?\s*$/m);
  if (!m) throw new Error(`Artículo sin slug en frontmatter: ${file}`);
  return m[1].trim();
}

function validateArticles() {
  return {
    name: 'validate-articles-contract',
    hooks: {
      'astro:build:start': async () => {
        const dir = path.resolve('./src/content/articulos');
        if (!fs.existsSync(dir)) return;
        const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
        const seen = new Set();
        for (const file of files) {
          const fm = readFrontmatter(path.join(dir, file));
          const slug = getSlug(fm, file);
          if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(slug)) {
            throw new Error(`Slug con formato inválido en ${file}: "${slug}"`);
          }
          const expected = file.replace(/\.md$/, '');
          if (slug !== expected) {
            throw new Error(`Slug no coincide con nombre de archivo: ${file} (slug="${slug}", esperado="${expected}")`);
          }
          if (seen.has(slug)) throw new Error(`Slug duplicado: ${slug}`);
          seen.add(slug);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://jorgeoscanoa.com',
  output: 'static',
  integrations: [validateArticles()],
});
