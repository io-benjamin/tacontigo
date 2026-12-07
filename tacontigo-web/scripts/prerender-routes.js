// Runs after `npm run build` (as the npm "postbuild" step).
// Writes one HTML file per route (About.html, Catering.html, 404.html) with that page's own
// title, description, canonical URL and plain-HTML summary, so search engines see real,
// distinct pages before JavaScript runs. Netlify serves /About from About.html automatically.
const fs = require('fs');
const path = require('path');
const routes = require('../src/seo-routes.json');

const SITE = 'https://rvatacontigo.com';
const buildDir = path.join(__dirname, '..', 'build');
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(key, meta) {
  const url = key === '404' ? null : SITE + (key === '/' ? '/' : key);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(meta.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(meta.title)}$2`)
    .replace(/<h1>[^<]*<\/h1>/, `<h1>${escape(meta.heading)}</h1>`);
  if (url) {
    html = html
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  } else {
    html = html
      .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  }
  return html;
}

for (const [key, meta] of Object.entries(routes)) {
  const file = key === '/' ? 'index.html' : key === '404' ? '404.html' : `${key.slice(1)}.html`;
  fs.writeFileSync(path.join(buildDir, file), render(key, meta));
  console.log(`prerender-routes: wrote build/${file}`);
}
