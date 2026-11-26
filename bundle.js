const fs = require('fs');
const path = require('path');

const dir = __dirname;
const style = fs.readFileSync(path.join(dir, 'style.css'), 'utf-8');
const questions = fs.readFileSync(path.join(dir, 'questions.js'), 'utf-8');
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf-8');
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf-8');

html = html.replace('<link rel="stylesheet" href="style.css">', `<style>\n${style}\n</style>`);
html = html.replace(
  /<script src="questions\.js"><\/script>\s*<script src="app\.js"><\/script>/,
  `<script>\n${questions}\n\n${app}\n</script>`
);

fs.writeFileSync(path.join(dir, 'standalone_app.html'), html, 'utf-8');
console.log('Successfully created standalone_app.html, size:', fs.statSync(path.join(dir, 'standalone_app.html')).size, 'bytes');
