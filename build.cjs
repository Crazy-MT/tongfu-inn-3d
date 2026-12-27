const fs = require('node:fs');
const episodes = ['一', '二', '三'].map((n, i) => ({
  file: `走进同福客栈-第${n}回-完整版.html`,
  path: i ? `episode-${i + 1}/` : ''
}));

for (const {file, path} of episodes) {
  let html = fs.readFileSync(file, 'utf8');
  for (const target of episodes) {
    if (target.file === file) continue;
    const link = `href="${target.file}"`;
    if (!html.includes(link)) throw new Error(`${file} 缺少目录链接 ${target.file}`);
    html = html.replace(link, `href="${path ? '../' : './'}${target.path}"`);
  }
  fs.mkdirSync('public/' + path, {recursive: true});
  fs.writeFileSync('public/' + path + 'index.html', html);
}
