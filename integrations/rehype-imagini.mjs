// Imaginile din textul articolelor: primesc lățime și înălțime (pagina nu mai
// „sare” la încărcare) și încărcare leneșă. Schițele cu text (/schite/) stau
// într-un cadru care se derulează pe orizontală pe telefon, ca să se poată citi.
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const cache = new Map();
async function size(src) {
  if (!cache.has(src)) {
    const file = 'public' + decodeURIComponent(src);
    cache.set(src, existsSync(file) ? sharp(file).metadata().then((m) => [m.width, m.height], () => null) : null);
  }
  return cache.get(src);
}

export default function rehypeImagini() {
  return async (tree) => {
    const jobs = [];
    const walk = (node) => {
      node.children?.forEach((c, i) => {
        if (c.tagName === 'img' && c.properties?.src?.startsWith('/')) jobs.push([node, i, c]);
        // Tabelele late se derulează în cadrul lor, nu lățesc pagina pe telefon.
        if (c.tagName === 'table') {
          node.children[i] = { type: 'element', tagName: 'div', properties: { style: 'overflow-x:auto', tabIndex: 0, role: 'group', ariaLabel: 'Tabel, se poate derula pe orizontală' }, children: [c] };
        }
        walk(c);
      });
    };
    walk(tree);
    for (const [parent, i, img] of jobs) {
      const s = await size(img.properties.src);
      if (s) Object.assign(img.properties, { width: Math.round(s[0]), height: Math.round(s[1]) });
      Object.assign(img.properties, { loading: 'lazy', decoding: 'async' });
      if (img.properties.src.includes('/schite/')) {
        parent.children[i] = { type: 'element', tagName: 'span', properties: { className: ['schita'], tabIndex: 0, role: 'group', ariaLabel: 'Schiță, se poate derula pe orizontală' }, children: [img] };
      }
    }
  };
}
