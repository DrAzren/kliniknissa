// Render mana-mana komposisi: npx tsx scripts/comp.ts --id=Demo3D [--frames=0,60,200 | --video] [--scale=0.5]
import path from 'node:path';
import fs from 'node:fs';
import {renderMedia, renderStill} from '@remotion/renderer';
import {arg, ROOT} from './util';
import {browserExecutable, chromiumOptions, getBundle, getComp} from './remotion';

(async () => {
  const id = arg('id')!;
  const out = path.join(ROOT, 'out', 'comp');
  fs.mkdirSync(out, {recursive: true});
  const comp = await getComp(id, {});
  const serveUrl = await getBundle();
  const scale = Number(arg('scale', '1'));
  const t0 = Date.now();
  if (arg('video')) {
    let last = -1;
    await renderMedia({
      serveUrl, composition: comp, inputProps: {}, outputLocation: path.join(out, `${id}.mp4`), codec: 'h264', videoBitrate: '8M', audioCodec: 'aac', audioBitrate: '192k', pixelFormat: 'yuv420p',
      browserExecutable, chromiumOptions, concurrency: Number(arg('concurrency', '4')), scale,
      onProgress: ({progress}) => {
        const p = Math.floor(progress * 10);
        if (p !== last) { last = p; process.stdout.write(`${p * 10}% `); }
      },
    });
  } else {
    for (const f of (arg('frames', '0') ?? '0').split(',').map(Number)) {
      const t = Date.now();
      await renderStill({serveUrl, composition: comp, output: path.join(out, `${id}-${String(f).padStart(4, '0')}.png`), frame: f, inputProps: {}, browserExecutable, chromiumOptions, scale});
      console.log('✓', id, f, `${Date.now() - t} ms`);
    }
  }
  console.log(`\nSiap: ${out} (${((Date.now() - t0) / 1000).toFixed(1)} s, ${comp.durationInFrames} bingkai)`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
