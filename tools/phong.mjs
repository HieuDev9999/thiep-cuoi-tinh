// Tạo fonts-data.js từ fonts.css và fonts/, để bản nhiều file vẫn nhúng được phông vào thiệp khi mở bằng file://
// Chạy lại sau khi đổi phông: node tools/phong.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), css = readFileSync(new URL('fonts.css', root), 'utf8');
const out = css.replace(/url\(([^)]+\.woff2)\)/g, (m, u) => `url(data:font/woff2;base64,${readFileSync(new URL(u, root)).toString('base64')})`);
writeFileSync(new URL('fonts-data.js', root), '/* Tự sinh bằng tools/phong.mjs. Không sửa tay. */\nwindow.ThiepFonts=' + JSON.stringify(out) + ';\n');
console.log('fonts-data.js', Math.round(out.length / 1024), 'KB');
