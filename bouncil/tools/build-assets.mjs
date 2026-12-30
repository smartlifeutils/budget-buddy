// node tools/build-assets.mjs <InkBounce project> <raw gameplay takes> [art|video]
// Draws the pictures of this site from the game's own drawing scripts and cuts the silent loops out of the raw takes.
// Needs Node, Google Chrome and ffmpeg.
import { writeFileSync, readFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const [game, raw, only] = process.argv.slice(2), OUT = new URL('../assets/', import.meta.url).pathname, from = p => import(pathToFileURL(join(game, p)).href);
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);
for (const d of ['images/rooms', 'images/shots', 'images/press', 'video', 'fonts']) mkdirSync(OUT + d, { recursive: true });

if (only !== 'video') {
  const { INK, INK_SHINE, YELLOW, WHITE, mix, line, r1, g, ball, silhouette, wrap, thread, pin, inkEyes, svg } = await from('Docs/Branding/Icon/draw.mjs');
  const { rooms, palettes } = await from('Tools/climb/art/world/rooms.mjs'), { assemble } = await from('Tools/climb/art/world/bosses.mjs');
  const { orbs } = await from('Tools/climb/art/world/orbs.mjs'), { full } = await from('Tools/climb/art/world/sheet_orbs.mjs');
  const { withChrome } = await from('Tools/climb/store/chrome.mjs');
  const wall = (p, w, h, tiles) => `<rect width="${w}" height="${h}" fill="${p.b}"/>` + (tiles
    ? `<path d="${Array.from({ length: Math.ceil(w / 130) }, (_, i) => `M${i * 130 + 50},0V${h}`).join('')}${Array.from({ length: Math.ceil(h / 130) }, (_, i) => `M0,${i * 130 + 40}H${w}`).join('')}" stroke="${p.l}" stroke-width="6" fill="none"/>`
    : `<path d="${[[.12, .24], [.5, .6], [.86, 1.02]].map(([a, b]) => `M${a * w + 90},0H${b * w + 90}L${b * w - 80},${h}H${a * w - 80}Z`).join('')}" fill="${p.l}"/>`);
  const prop = (n, x, y, s, flip) => g(`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`, rooms[n][2]);
  const stand = (n, x, floor, s, flip) => prop(n, x, floor - rooms[n][1] / 2 * s + 4 * s, s, flip);
  const shelf = (p, x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="17" fill="${p.d}"/><rect x="${x + 9}" y="${y + 17}" width="${w - 18}" height="9" fill="${p.dd}"/>`;
  const W = 1000, H = 640, scene = (key, tiles, back, boss, x, y, s, opt) => { const p = palettes[key]; return svg(W, H, [wall(p, W, H, tiles), back(p), g(`translate(${x} ${y}) scale(${s})`, assemble(boss, opt))].join('\n')); };
  const ROOMS = {
    desk: scene('desk', 0, p => stand('desk_globe', 95, 330, .72) + stand('desk_books', 215, 330, .6) + shelf(p, -10, 328, 310) + prop('desk_clock', 880, 150, .75) + stand('desk_pencils', 905, 560, .62) + shelf(p, 790, 558, 240) + prop('desk_photo', 200, 110, .6), 'blot', 520, 330, 1.02, { open: 1, lx: .1, ly: .4 }),
    craft: scene('craft', 0, p => stand('craft_jar', 90, 400, .9) + stand('craft_yarn', 225, 400, .75) + shelf(p, -10, 398, 330) + prop('craft_hoop', 860, 190, .85) + stand('craft_crayons', 900, 560, .85) + shelf(p, 770, 558, 260) + prop('craft_heart', 190, 130, .8), 'snips', 510, 330, 1.02, { lx: .2, ly: .4, a: 24 }),
    bed: scene('bed', 0, p => prop('bed_window', 150, 210, .75) + prop('bed_planets', 865, 170, .8) + stand('bed_telescope', 880, 600, .7) + prop('bed_star', 320, 520, .5) + prop('bed_stars', 160, 520, .8), 'eclipse', 520, 320, 1.02, { lx: .1, ly: .4 }),
    bath: scene('bath', 1, p => stand('bath_shampoo', 120, 360, .75) + shelf(p, -10, 358, 270) + prop('bath_mirror', 890, 190, .85) + stand('bath_duck', 880, 566, .75) + shelf(p, 760, 564, 260) + prop('bath_bubbles', 180, 540, .7), 'twins', 500, 320, 1.12, { lx: .1, ly: .4 }),
    kitchen: scene('kitchen', 1, p => prop('kitchen_pan', 110, 150, .8) + prop('kitchen_whisk', 230, 145, .75) + stand('kitchen_kettle', 130, 520, .8) + shelf(p, -10, 518, 270) + prop('kitchen_spices', 880, 170, .7) + stand('kitchen_mill', 890, 540, .8) + shelf(p, 790, 538, 240), 'furnace', 510, 325, 1.02, { open: 1, lx: .1, ly: .4 }),
  };
  const ids = Object.keys(orbs), balls = (cols, cell = 180) => { const rows = Math.ceil(ids.length / cols); return { w: cols * cell, h: rows * cell, s: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols * cell} ${rows * cell}" width="${cols * cell}" height="${rows * cell}"><rect width="100%" height="100%" fill="#FFFBF0"/>${ids.map((id, i) => g(`translate(${i % cols * cell + cell / 2} ${(i / cols | 0) * cell + cell / 2 + 4})`, full(orbs[id]))).join('')}</svg>` }; };
  // the wall behind the top of the home page, and the ink along its bottom edge
  const HW = 1920, HH = 900, d = palettes.desk, hero = svg(HW, HH, [wall(d, HW, HH), stand('desk_globe', 70, 300, .8), stand('desk_books', 210, 300, .7), shelf(d, -10, 298, 310), prop('desk_plane', 1010, 120, .8), prop('desk_clock', 1810, 160, .9), stand('desk_lamp', 1800, 640, .9, 1), stand('desk_mug', 1640, 640, .7), shelf(d, 1560, 638, 380), prop('desk_photo', 1010, 560, .8)].join('\n'));
  const ink = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 220" width="1920" height="220"><defs><clipPath id="eye"><ellipse rx="13.4" ry="15.2"/></clipPath></defs><path d="M0,150C160,140 300,128 400,80C470,44 520,16 600,16C680,16 730,44 800,84C920,150 1240,172 1920,132V220H0Z" fill="${INK}"/><path d="M462,84Q492,62 520,52M690,58Q716,70 742,86M1180,176Q1240,178 1300,176" fill="none" stroke="${INK_SHINE}" stroke-width="8" stroke-linecap="round"/>${g('translate(604 104) scale(2.9)', inkEyes([3, -2]))}</svg>`;
  writeFileSync(OUT + 'images/ink.svg', ink);
  const F1 = readFileSync(join(game, 'Docs/Branding/FeatureGraphic/F1.svg'), 'utf8').replace(/<svg [^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="36 0 952 500" width="952" height="500">');
  await withChrome(async ({ png }) => {
    const jpg = async (s, w, h, f, q = 3) => { await png({ svg: s, w: w * 2, h: h * 2, file: f + '.tmp.png' }); ff('-i', f + '.tmp.png', '-vf', `scale=${w}:${h}:flags=area`, '-q:v', q, '-pix_fmt', 'yuvj444p', f + '.jpg'); rmSync(f + '.tmp.png'); };
    for (const [k, s] of Object.entries(ROOMS)) await jpg(s, 1000, 640, `${OUT}images/rooms/${k}`);
    await jpg(hero, HW, HH, OUT + 'images/hero-wall'); await jpg(F1, 1200, 630, OUT + 'images/og-image', 2);
    for (const c of [8, 4]) { const b = balls(c), f = `${OUT}images/balls-${c}`; await png({ svg: b.s, w: b.w, h: b.h, file: f + '.tmp.png' }); ff('-i', f + '.tmp.png', '-vf', 'format=rgb24,split[a][b];[a]palettegen=max_colors=256:reserve_transparent=0[p];[b][p]paletteuse=dither=none', f + '.png'); rmSync(f + '.tmp.png'); }
  });
  for (const z of [32, 64, 180, 512]) ff('-i', join(game, 'Docs/Branding/Icon/ios-1024.png'), '-vf', `scale=${z}:${z}:flags=area`, '-pix_fmt', 'rgb24', `${OUT}images/icon-${z}.png`);
  ff('-i', join(game, 'Docs/Branding/AppStore/search-3840x2560.png'), '-vf', 'crop=2640:1690:600:400,scale=1000:640:flags=area', '-q:v', 3, '-pix_fmt', 'yuvj444p', OUT + 'images/string.jpg');
  copyFileSync(join(game, 'Docs/Branding/Logo/bouncil-wordmark.svg'), OUT + 'images/bouncil.svg');
  ff('-i', join(game, 'Docs/Branding/Logo/bouncil-wordmark.png'), '-vf', 'scale=1200:-1:flags=area', OUT + 'images/press/bouncil-logo.png');
  copyFileSync(join(game, 'Docs/Branding/Icon/ios-1024.png'), OUT + 'images/press/bouncil-icon-1024.png');
  for (let i = 1; i <= 6; i++) { const src = join(game, `Docs/Branding/Store/google/phone/en/${i}.jpg`); copyFileSync(src, `${OUT}images/shots/${i}.jpg`); ff('-i', src, '-vf', 'scale=360:-1:flags=area', '-q:v', 3, `${OUT}images/shots/${i}-small.jpg`); }
  copyFileSync(join(game, 'Assets/_Game/Climb/Resources/Climb/Fonts/LilitaOne-Regular.ttf'), OUT + 'fonts/lilita-one.ttf');
}
if (only !== 'art') {
  // name, take, first frame, last frame, crop (of the take, before scaling)
  const LOOPS = [['draw', 'v_start', 116, 348, '1080:1350:0:360'], ['ink', 'v_glass', 278, 452, '1080:1350:0:570'], ['boss', 'v_boss', 366, 598, '1080:1350:0:250'], ['glass', 'phone_tower', 202, 418, '1080:1350:0:200']];
  for (const [n, take, a, b, crop] of LOOPS) {
    ff('-framerate', 60, '-start_number', a, '-i', join(raw, 'takes', take, '%05d.jpg'), '-frames:v', Math.floor((b - a) / 2), '-vf', `fps=30,crop=${crop},scale=640:800:flags=lanczos`, '-c:v', 'libx264', '-crf', 26, '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${OUT}video/loop-${n}.mp4`);
    ff('-i', `${OUT}video/loop-${n}.mp4`, '-frames:v', 1, '-q:v', 3, `${OUT}video/loop-${n}.jpg`);
  }
  // Clean captures for the press kit, without the store headlines: name, frame
  const CAPTURES = { start: 'takes/v_start/00230.jpg', rush: 'takes/v_start/00390.jpg', glass: 'picture_sources/phone/5.png', snips: 'takes/phone_glass/00474.png', blot: 'takes/test_c/00510.png', oven: 'picture_sources/phone/2.png', ink: 'picture_sources/phone/4.png', saws: 'takes/v_ink/00366.jpg', shop: 'picture_sources/phone/en/3.png', map: 'picture_sources/phone/en/6.png' };
  for (const [n, f] of Object.entries(CAPTURES)) {
    ff('-i', join(raw, f), '-q:v', 2, '-pix_fmt', 'yuvj444p', `${OUT}images/press/${n}.jpg`);
    ff('-i', join(raw, f), '-vf', 'scale=360:-2:flags=area', '-q:v', 3, `${OUT}images/press/${n}-small.jpg`);
  }
  const film = join(game, 'Docs/Branding/Store/video/store_en_1080x1920.mp4');
  ff('-i', film, '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-crf', 25, '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k', OUT + 'video/trailer.mp4');
  ff('-ss', '2.2', '-i', film, '-frames:v', 1, '-vf', 'scale=720:-1', '-q:v', 3, OUT + 'video/trailer-poster.jpg');
}
