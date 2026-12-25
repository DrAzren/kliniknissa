// Gambar pegun pantas untuk semakan: beberapa pelayar serentak yang diguna semula, kemudian dicantum menjadi satu helaian.
//   npx tsx scripts/shots.ts --topic=X [--scenes=intro,zaki] [--at=1.2,3.4] [--n=2] [--scale=0.5] [--cols=5] [--name=semak]
//   npx tsx scripts/shots.ts --id=Gallery3D --frames=0,1,2
import path from 'node:path';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {arg, readJson, ROOT, topicDir} from './util';
import {browserExecutable, chromiumOptions, getBundle} from './remotion';
import {sceneTimings} from '../src/lib/timeline';

(async () => {
  const topic = arg('topic');
  const id = arg('id') ?? 'Video';
  const inputProps = topic ? {topic, avatar: 'dr-azren', coverIntro: false, silent: true} : {};
  const pts: [string, number][] = [];
  if (topic && id === 'Video') {
    const sc = sceneTimings(readJson(path.join(topicDir(topic), 'script.json')), readJson(path.join(topicDir(topic), 'words.json')));
    const want = arg('scenes')?.split(',');
    const n = Number(arg('n', '1'));
    if (!arg('at') || want)
      sc.filter((s) => !want || want.includes(s.id)).forEach((s) => {
        for (let k = 0; k < n; k++) {
          const t = n === 1 ? (s.start + s.end) / 2 : s.start + 0.35 + ((s.end - s.start - 0.55) * k) / (n - 1);
          pts.push([`${s.id} ${t.toFixed(1)}`, Math.round(t * 30)]);
        }
      });
    (arg('at') ?? '').split(',').filter(Boolean).forEach((t) => pts.push([`${t}s`, Math.round(Number(t) * 30)]));
  } else (arg('frames') ?? '0').split(',').forEach((f) => pts.push([`#${f}`, Number(f)]));
  const serveUrl = await getBundle();
  const out = path.join(ROOT, 'out', 'shots');
  fs.mkdirSync(out, {recursive: true});
  const name = arg('name') ?? topic ?? id;
  const jobs = pts.map(([label, frame], i) => ({label, frame, file: path.join(out, `${name}-${String(i).padStart(2, '0')}.png`)}));
  const files = jobs.map((j) => j.file);
  const queue = [...jobs];
  const t0 = Date.now();
  await Promise.all(
    Array.from({length: Math.min(4, jobs.length)}, async () => {
      const b = await openBrowser('chrome', {browserExecutable, chromiumOptions});
      const comp = await selectComposition({serveUrl, id, inputProps, puppeteerInstance: b});
      for (let j = queue.shift(); j; j = queue.shift()) {
        await renderStill({serveUrl, composition: comp, output: j.file, frame: Math.min(comp.durationInFrames - 1, j.frame), inputProps, puppeteerInstance: b, scale: Number(arg('scale', '0.5'))});
        execFileSync('mogrify', ['-gravity', 'SouthWest', '-fill', 'white', '-undercolor', '#000a', '-pointsize', '20', '-annotate', '+4+4', j.label, j.file]);
      }
      await b.close({silent: true});
    }),
  );
  const cols = Number(arg('cols', '5'));
  for (let i = 0, k = 1; i < files.length; i += cols, k++) {
    const sheet = path.join(out, `${name}-helaian${k}.jpg`);
    execFileSync('convert', [...files.slice(i, i + cols), '+append', '-quality', '90', sheet]);
    console.log(sheet);
  }
  console.log(`${files.length} gambar, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
