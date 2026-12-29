// The first 16 paintings replace old silhouette masks. Slots 40–55 are in full colour.
// Run from fxatlas.py. ImageMagick 7 packs the cells without another runtime sampler.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url));
const output = root + 'assets/tex/fx.webp';
const slots = [12, 13, 15, 20, 25, 26, 27, 28, 29, 30, 31, 37, 16, 17, 18, 19];
const at = i => '+' + i % 8 * 128 + '+' + (i >> 3) * 128;
const args = [process.argv[2], '-colorspace', 'sRGB', '-type', 'TrueColor', '(', 'tools/forge/paint.webp', '-write', 'mpr:art', '+delete', ')'];
function place(crop, dest) {
  args.push('(', 'mpr:art', '-crop', crop, '+repage', ')', '-geometry', at(dest), '-compose', 'Copy', '-composite');
}
slots.forEach((dst, i) => place('128x128' + at(i), dst));
place('1024x384+0+256', 40);
execFileSync('magick', [...args, '-quality', '93', '-define', 'webp:method=6', output], { cwd: root });
