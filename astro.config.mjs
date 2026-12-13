import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { AUTHOR } from './src/consts.ts';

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

function getNodeText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (Array.isArray(node.children)) return node.children.map(getNodeText).join('');
  return '';
}

function isH2(node) {
  return node && node.type === 'element' && node.tagName === 'h2';
}

// Añade rel="noopener" a los enlaces externos de la sección Fuentes.
function addNoopener(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'element') {
    if (
      node.tagName === 'a' &&
      node.properties &&
      typeof node.properties.href === 'string' &&
      /^https?:\/\//i.test(node.properties.href)
    ) {
      const current = node.properties.rel;
      const rel = Array.isArray(current) ? current : current ? [current] : [];
      if (!rel.includes('noopener')) rel.push('noopener');
      node.properties.rel = rel;
    }
    if (Array.isArray(node.children)) node.children.forEach(addNoopener);
  }
}

// Envuelve "Mi criterio" y "Fuentes" (desde el h2 hasta el siguiente h2) para
// poder estilarlos como bloques propios, conservando los nodos y sus ids.
function rehypeArticleSections() {
  return (tree) => {
    const children = tree.children;
    if (!Array.isArray(children)) return;
    const result = [];
    for (let i = 0; i < children.length; i += 1) {
      const node = children[i];
      if (isH2(node)) {
        const label = getNodeText(node).trim().toLowerCase();
        const isCriterio = label === 'mi criterio';
        const isFuentes = label === 'fuentes';
        if (isCriterio || isFuentes) {
          const wrapper = {
            type: 'element',
            tagName: 'div',
            properties: { className: [isCriterio ? 'mi-criterio' : 'fuentes'] },
            children: [node],
          };
          if (isCriterio) {
            wrapper.children.push({
              type: 'element',
              tagName: 'p',
              properties: { className: ['mi-criterio-author'] },
              children: [{ type: 'text', value: AUTHOR }],
            });
          }
          let j = i + 1;
          while (j < children.length && !isH2(children[j])) {
            wrapper.children.push(children[j]);
            j += 1;
          }
          if (isFuentes) addNoopener(wrapper);
          result.push(wrapper);
          i = j - 1;
          continue;
        }
      }
      result.push(node);
    }
    tree.children = result;
  };
}

export default defineConfig({
  site: 'https://jorgeoscanoa.com',
  output: 'static',
  markdown: {
    rehypePlugins: [rehypeArticleSections],
  },
  integrations: [validateArticles()],
});
