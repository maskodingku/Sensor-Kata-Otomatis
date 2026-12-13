import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const docsSrcDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(docsSrcDir, '..');

const sourceScreenshotsDir = path.join(repoRoot, 'image-screenshoot');
const sourceIconsDir = path.join(repoRoot, 'icons');

const targetScreenshotsDir = path.join(docsSrcDir, 'public', 'assets', 'screenshots');
const targetIconsDir = path.join(docsSrcDir, 'public', 'assets', 'icons');

function copyFiles(srcDir, destDir, filterFn) {
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });

  if (!fs.existsSync(srcDir)) {
    throw new Error(`Direktori sumber tidak ditemukan: ${srcDir}`);
  }

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let count = 0;

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (filterFn && !filterFn(entry.name)) continue;

    fs.copyFileSync(
      path.join(srcDir, entry.name),
      path.join(destDir, entry.name)
    );
    count += 1;
  }

  return count;
}

const screenshotCount = copyFiles(sourceScreenshotsDir, targetScreenshotsDir, (name) =>
  /\.(png|jpg|jpeg|webp)$/i.test(name)
);
const iconCount = copyFiles(sourceIconsDir, targetIconsDir, (name) =>
  /\.(png|svg|ico)$/i.test(name)
);

const publicDir = path.join(docsSrcDir, 'public');
const verificationFiles = fs
  .readdirSync(docsSrcDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /^google[a-z0-9]+\.html$/i.test(entry.name));

for (const entry of verificationFiles) {
  fs.copyFileSync(
    path.join(docsSrcDir, entry.name),
    path.join(publicDir, entry.name)
  );
}

console.log(
  `[sync-assets] Disalin ${screenshotCount} screenshot, ${iconCount} ikon, dan ${verificationFiles.length} file verifikasi Google ke public/.`
);
