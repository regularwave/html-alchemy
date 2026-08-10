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
const dir = path.dirname(filePath);

let stylesAdded = false;
let scriptsAdded = false;

const links = root.querySelectorAll('link[rel="stylesheet"]');
links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('http')) {
        const cssPath = path.join(dir, href);
        if (fs.existsSync(cssPath)) {
            const cssContent = fs.readFileSync(cssPath, 'utf-8');
            link.replaceWith(`\n<style>\n${cssContent}\n</style>\n`);
            stylesAdded = true;
        }
    }
});

const scripts = root.querySelectorAll('script[src]');
scripts.forEach(script => {
    const src = script.getAttribute('src');
    if (src && !src.startsWith('http')) {
        const jsPath = path.join(dir, src);
        if (fs.existsSync(jsPath)) {
            const jsContent = fs.readFileSync(jsPath, 'utf-8');
            script.replaceWith(`\n<script>\n${jsContent}\n</script>\n`);
            scriptsAdded = true;
        }
    }
});

if (!stylesAdded && !scriptsAdded) {
    console.log('No external CSS or JS found to join.');
    process.exit(0);
}

fs.writeFileSync(filePath, root.toString());
console.log('Success: joined files into a single HTML document.');