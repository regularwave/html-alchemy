const fs = require('fs');
const path = require('path');
const { parse } = require('node-html-parser');

// get active file from VS Code
const filePath = process.argv[2];

if (!filePath || path.extname(filePath) !== '.html') {
    console.error('Error: You must run this command while an HTML file is active.');
    process.exit(1);
}

const htmlContent = fs.readFileSync(filePath, 'utf-8');
const root = parse(htmlContent);

const styleNodes = root.querySelectorAll('style:not([href])');
const scriptNodes = root.querySelectorAll('script:not([src])');

let cssContent = '';
let jsContent = '';

styleNodes.forEach(node => {
    cssContent += node.textContent + '\n';
    node.remove();
});

scriptNodes.forEach(node => {
    jsContent += node.textContent + '\n';
    node.remove();
});

if (!cssContent.trim() && !jsContent.trim()) {
    console.log('No inline CSS or JS found to split.');
    process.exit(0);
}

const head = root.querySelector('head');
if (head && styleNodes.length > 0) {
    head.insertAdjacentHTML('beforeend', '\n  <link rel="stylesheet" href="style.css">\n');
}

const body = root.querySelector('body');
if (body && scriptNodes.length > 0) {
    body.insertAdjacentHTML('beforeend', '\n  <script src="script.js" defer></script>\n');
}

const dir = path.dirname(filePath);

if (cssContent.trim()) fs.writeFileSync(path.join(dir, 'style.css'), cssContent.trim());
if (jsContent.trim()) fs.writeFileSync(path.join(dir, 'script.js'), jsContent.trim());

fs.writeFileSync(filePath, root.toString());
console.log('Success: split inline blocks into separate files.');