// Render panjang untuk topik 3D. WebGL perisian terhad pada satu proses GPU setiap pelayar, jadi video dipecahkan kepada
// beberapa bahagian yang dirender serentak oleh proses berasingan, kemudian dicantum dan diberi audio.
//   npx tsx scripts/chunks.ts --topics=a,b [--procs=4] [--size=240]      -> out/<topic>/dr-azren.mp4
// Bahagian yang sudah siap (out/<topic>/chunks/*.mp4) dilangkau, jadi render yang terhenti boleh disambung.
import path from 'node:path';
import fs from 'node:fs';
import {execFileSync, spawn, spawnSync} from 'node:child_process';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {arg, readJson, ROOT, topicDir} from './util';
import {browserExecutable, chromiumOptions, getBundle} from './remotion';

const propsOf = (topic: string) => ({topic, avatar: 'dr-azren', coverIntro: false, silent: false});
type Job = {id: string; props: Record<string, unknown>; from: number; to: number; out: string};

const child = async () => {
  const j: Job = JSON.parse(process.env.CHUNK_JOB!);
  const serveUrl = arg('serve')!;
  const comp = await selectComposition({serveUrl, id: j.id, inputProps: j.props, browserExecutable, chromiumOptions});
  const tmp = j.out.replace(/\.mp4$/, '.part.mp4');
  await renderMedia({serveUrl, composition: comp, inputProps: j.props, outputLocation: tmp, codec: 'h264', videoBitrate: '6500K', muted: true, pixelFormat: 'yuv420p', frameRange: [j.from, j.to], concurrency: Number(arg('tabs', '1')), browserExecutable, chromiumOptions, timeoutInMilliseconds: 120000});
  fs.renameSync(tmp, j.out);
};

const loudness = (file: string) => {
  const t = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {encoding: 'utf8'}).stderr;
  const g = (re: RegExp) => parseFloat(t.match(re)!.pop()!.match(/-?[\d.]+/)![0]);
  return {I: g(/I:\s+(-?[\d.]+) LUFS/g), tp: g(/Peak:\s+(-?[\d.]+) dBFS/g)};
};

const parent = async () => {
  const serveUrl = await getBundle();
  const topics = (arg('topics') ?? '').split(',').filter(Boolean);
  const size = Number(arg('size', '240'));
  const jobs: Job[] = [];
  const info: {topic: string; dir: string; frames: number}[] = [];
  for (const topic of topics) {
    const comp = await selectComposition({serveUrl, id: 'Video', inputProps: propsOf(topic), browserExecutable, chromiumOptions});
    const dir = path.join(ROOT, 'out', topic, 'chunks');
    fs.mkdirSync(dir, {recursive: true});
    info.push({topic, dir, frames: comp.durationInFrames});
    for (let a = 0, i = 0; a < comp.durationInFrames; a += size, i++) {
      const out = path.join(dir, `${String(i).padStart(3, '0')}.mp4`);
      if (!fs.existsSync(out)) jobs.push({id: 'Video', props: propsOf(topic), from: a, to: Math.min(comp.durationInFrames - 1, a + size - 1), out});
    }
  }
  const total = jobs.length;
  console.log(`${total} bahagian, ${info.map((x) => `${x.topic}: ${x.frames} bingkai`).join(', ')}`);
  let done = 0;
  const t0 = Date.now();
  const worker = async () => {
    for (let j = jobs.shift(); j; j = jobs.shift()) {
      const job = j;
      for (let k = 0; k < 2; k++) {
        const code = await new Promise<number>((res) => {
          const p = spawn('npx', ['tsx', 'scripts/chunks.ts', '--child', `--serve=${serveUrl}`, `--tabs=${arg('tabs', '1')}`], {cwd: ROOT, env: {...process.env, CHUNK_JOB: JSON.stringify(job)}, stdio: ['ignore', 'ignore', 'pipe']});
          let err = '';
          p.stderr.on('data', (d) => (err += d));
          p.on('close', (c) => {
            if (c) console.log(`  ! ${job.out} gagal (${k + 1}): ${err.slice(-400)}`);
            res(c ?? 1);
          });
        });
        if (!code) break;
        if (k) throw new Error(`Gagal dua kali: ${job.out}`);
      }
      done++;
      console.log(`${done}/${total} ${path.relative(path.join(ROOT, 'out'), job.out)} · ${((Date.now() - t0) / 60000).toFixed(1)} min`);
    }
  };
  // Bunyi dirender sekali untuk seluruh video (audioOnly: tanpa babak 3D), serentak dengan bahagian gambar.
  const audio = async () => {
    for (const {topic, dir} of info) {
      const props = {...propsOf(topic), audioOnly: true};
      const comp = await selectComposition({serveUrl, id: 'Video', inputProps: props, browserExecutable, chromiumOptions});
      await renderMedia({serveUrl, composition: comp, inputProps: props, outputLocation: path.join(dir, 'audio.wav'), codec: 'wav', concurrency: 1, browserExecutable, chromiumOptions});
      console.log(`bunyi ${topic} siap · ${((Date.now() - t0) / 60000).toFixed(1)} min`);
    }
  };
  await Promise.all([...Array.from({length: Number(arg('procs', '4'))}, worker), audio()]);
  for (const {topic, dir, frames} of info) {
    const list = path.join(dir, 'list.txt');
    const files = fs.readdirSync(dir).filter((f) => /^\d+\.mp4$/.test(f)).sort();
    fs.writeFileSync(list, files.map((f) => `file '${f}'`).join('\n'));
    const vid = path.join(dir, 'video.mp4'), wav = path.join(dir, 'audio.wav'), final = path.join(ROOT, 'out', topic, 'dr-azren.mp4');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', vid]);
    const m = loudness(wav);
    // Naikkan ke -14 LUFS; limiter hanya menyentuh puncak yang melepasi kira-kira -1.9 dB (contohnya bila suara asal perlahan).
    const gain = -14 - m.I + (-14 - m.I > -1.05 - m.tp ? 0.2 : 0);
    const af = `volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=level=false:limit=0.80:attack=3:release=60,aresample=48000`;
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', af, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', final]);
    const a = loudness(final);
    const n = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets,width,height,r_frame_rate:format=duration', '-of', 'csv=p=0', final]).toString().trim().replace(/\n/g, ' ');
    const words = readJson(path.join(topicDir(topic), 'words.json'));
    console.log(`✓ ${final}\n  ${n} (jangkaan ${frames} bingkai, ${(words.duration + 0.5).toFixed(2)} s) · audio ${m.I.toFixed(1)} LUFS / TP ${m.tp.toFixed(1)} -> gain ${gain.toFixed(2)} dB -> ${a.I.toFixed(1)} LUFS / TP ${a.tp.toFixed(1)}`);
  }
};

(arg('child') ? child() : parent()).catch((e) => {
  console.error(e);
  process.exit(1);
});
