# Animasi Klinik Nissa — video TikTok 9:16 dengan avatar Dr. Azren

Semua animasi dilukis dengan kod (SVG dalam React/Remotion) dan dirender di komputer sendiri. Tiada servis video berbayar dan tiada imej AI. Suara datang daripada ElevenLabs (klon "Dr Azren").

## Pasang
1. Pasang Node.js 18 ke atas dan ffmpeg (`ffmpeg`, `ffprobe` dalam PATH).
2. Dalam folder ini:
   ```bash
   npm install
   cp .env.example .env    # isi ELEVENLABS_API_KEY=... (jangan commit .env)
   ```

## Arahan
| Arahan | Fungsi |
|---|---|
| `npm run voice -- --topic=<id>` | Jana suara **sekali sahaja** (`/with-timestamps`). Kalau `public/topics/<id>/voice.mp3` dah ada, ia tak guna kredit. Kalau anda letak fail suara sendiri, ia buat masa perkataan dengan faster-whisper. |
| `npm run render -- --avatar=dr-azren` | Render video + thumbnail ke `out/<topik>/`. Tambah `--cover-intro` untuk letak thumbnail sebagai 0.5 s pertama. |
| `npm run render:all` | Render semua avatar dalam `config/avatars.json`. |
| `npm run cover -- --avatar=dr-azren` | Thumbnail PNG 1080×1920 sahaja. |
| `npm run stills -- --late` | PNG pertengahan & hujung setiap babak + `contact.jpg` untuk semakan visual. |
| `npm run studio` | Buka Remotion Studio untuk pratonton. |

Topik lalai ialah `dunia-tanpa-kesihatan-mental`. Topik lain: `kenali-bipolar`, `kenali-eczema`, `jenis-nyamuk`, `darah-tinggi`, `kemurungan-lelaki`, `hfmd`, `strok`, `murung-selepas-bersalin`, `batuk-kering-tb`, `refluks-asid`, `adhd-dewasa`, `sawan-demam`. Sembilan topik terakhir berkongsi kit `src/topics/_kit/kit.tsx` (ikon SVG, kad, cop diagnosis, babak bernombor `PointScene`). Guna `--topic=<id>` untuk topik lain.

Render menghasilkan 1080×1920, 30 fps, H.264 ~8 Mbps. Kelantangan dinaikkan dengan gain biasa ke ~-14 LUFS (true peak kekal bawah -1 dB, tiada compressor/limiter). Skrip juga menyemak resolusi, tempoh (suara + 0.5 s) dan aliran audio dengan ffprobe.

## Struktur
```
config/avatars.json             preset avatar (dr-azren)
config/dr-azren-avatar-sheet.png helaian rujukan: 8 mood + bayang
topics/<id>/script.json         SUMBER TUNGGAL: teks suara, babak, kata kunci, pembetulan kapsyen, teks cover
topics/<id>/words.json          masa setiap perkataan (dari ElevenLabs / Scribe / whisper)
public/topics/<id>/voice.mp3    take suara (diguna semula)
src/components/Avatar.tsx       <Avatar mood pose preset silhouette />
src/components/Caption.tsx      kapsyen atas + label bawah "#N"
src/topics/<id>/scenes.tsx      babak (lukisan SVG) untuk topik itu
src/topics/<id>/Cover.tsx       thumbnail
src/topics/index.ts             daftar topik
scripts/                        voice, words, render, stills
```

## Avatar Dr. Azren
Dilukis berdasarkan gambar rujukan: rambut hitam belah tepi, cermin mata bulat nipis, kulit sawo matang, scrub beige dengan poket dada, stetoskop di leher, jam tangan. Ia disimpan sebagai preset `dr-azren` supaya semua video akan datang guna watak yang sama.

- Mood: `neutral`, `happy`, `curious`, `tired`, `sad`, `angry` (dengan `anger` 0–1 untuk muka merah), `shock`, `fake-smile`.
- Pose: `down`, `clasp`, `point`, `wave`, `chin`.
- `silhouette` menukar semua warna kepada `#120B33` (bayang).
- Mata berkelip dan badan "bernafas" secara automatik.

Contoh: `<Avatar preset={preset} mood="happy" pose="wave" width={560} />`

### Tambah avatar baru
Tambah satu objek dalam `config/avatars.json` (salin `dr-azren`, tukar `id` dan warna). Medan: `skin`, `skinShade`, `hair` (`side-part`/`short`), `hairColor`, `top`, `topColor`, `topShade`, `accessory` (`glasses-round` atau `null`), `stethoscope`, `watch`, `stubble`. Kemudian `npm run render -- --avatar=<id-baru>`. Untuk gaya rambut/baju baharu, tambah bentuknya dalam `src/components/Avatar.tsx`. Sudah ada: `hair: "hijab"` (tudung bawal, warna `hijabColor`/`hijabShade`) dan `moustache: true`. Watak cerita yang bukan pencerita (contohnya Aina, Mak, Ayah dalam `kenali-bipolar`) ditakrif dalam fail `scenes.tsx` topik itu, bukan dalam `config/avatars.json`.

## Gaya avatar 3D (mulai 25 Dis 2026)
Semua muka manusia ialah avatar 3D yang dibina dengan kod (three.js dalam Remotion). Tiada imej AI. Contoh lengkap dengan Dr. Azren: topik `berhenti-merokok`, `demensia` dan `takut-ke-sekolah`. Dengan Dr. Aminah: `pmos`, `kerap-marah` dan `rabun-jauh`.

```
src/avatar3d/cast.ts            barisan watak (Dr. Azren, Dr. Aminah, Zaki, Mak Rokiah, Damia ...): warna kulit, rambut/tudung, baju
src/avatar3d/actor.ts           Actor: x, z, yaw, mood, pose, legs, hold, talk ... (nilai tetap atau senarai [bingkai, nilai])
src/avatar3d/poses.ts           pose dan mood
src/avatar3d/kit3d.tsx          <Shot> (set + kamera + pelakon + prop) dan animasi prop (show, plaque, confetti, tears ...)
src/avatar3d/world.ts           set: ruang tamu, dapur, bilik, klinik, jalan kampung, padang, pagar sekolah, bilik darjah, bilik ujian mata, studio
src/avatar3d/props3.ts          prop 3D (umum)
src/avatar3d/props4.ts          prop 3D batch Dr. Aminah: ovari, ultrabunyi, emoji, kad pandangan kabur, alat ujian mata ...
src/topics/_kit3d/shared.tsx    babak kongsi: Five3D ("5 perkara"), Closing3D, row3, tag3, driveIn (ambulans)
```

| Arahan | Fungsi |
|---|---|
| `npx tsx scripts/shots.ts --topic=<id> [--at=3.2,7.5] [--n=3] [--scale=0.4]` | Helaian semakan pantas dalam `out/shots/` (24 gambar ≈ 40 s). |
| `npx tsx scripts/chunks.ts --topics=<id>,<id>` | Render akhir: bahagian 8 saat dalam 4 proses serentak, dicantum, kemudian bunyi diselaraskan ke −14 LUFS (limiter untuk puncak) ke `out/<id>/dr-azren.mp4`. Tiga video ≈ 35 minit tanpa GPU. |
| `npm run cover -- --topic=<id>` | Thumbnail 3D. |

- **Pilih doktor:** `Five3D` dan `Closing3D` menerima `doctor="aminah"` (asal: `azren`). Suara Dr. Aminah: `uFdZbpnXsSJhPEhajxEx`, dengan penutup "Saya Doktor Aminah".
- **Watak baharu:** tambah satu baris dalam `cast.ts` (salin watak yang hampir sama, tukar `id` dan warna).
- **Selepas ubah kod:** `chunks.ts` melangkau bahagian yang sudah siap. Padam bahagian yang terjejas dalam `out/<id>/chunks/` dahulu.
- **Ruang teks:** kapsyen duduk pada y 250–520 px dan label "#N" pada y 1385–1495 px. Letak muka dan prop di antaranya, sekurang-kurangnya 0.25 unit dari tepi.
- **Huruf 3D:** fon 3D tiada `"`, `&` dan `›`. `text3` memberi ralat jika ada huruf yang tiada.

## Buat video topik baharu
1. Salin `topics/dunia-tanpa-kesihatan-mental/` dan `src/topics/dunia-tanpa-kesihatan-mental/` ke id baharu.
2. Edit `script.json`:
   - `voice.text`: skrip penuh. Tag dalam `[ ]` ialah arahan emosi (tak dibaca).
   - `scenes`: senarai babak. `marker` = perkataan/frasa yang memulakan babak (sempadan = masa perkataan itu tolak 0.1 s, dikira automatik). `n` + `label` = label bawah "#N".
   - `keywords` (kuning), `corrections` (contohnya "Doktor Azren" → "Dr. Azren", "dua minggu" → "2 minggu"), `cover`.
   - Struktur "N perkara bernombor + penutup" boleh diguna semula. Perkataan nombor ("Satu.", "Dua." …) dipaparkan sendiri, kuning 110px.
3. Lukis babak dalam `scenes.tsx` (satu komponen bagi setiap `id` babak) dan daftarkan topik dalam `src/topics/index.ts`.
4. `npm run voice -- --topic=<id>`, semak transkrip, kemudian `npm run stills -- --topic=<id> --late` dan `npm run render -- --topic=<id> --avatar=dr-azren`.

### Muzik latar & SFX (pilihan)
Tambah blok `audio` dalam `script.json` (contoh: `topics/jenis-nyamuk/script.json`). Fail diletak dalam `public/topics/<id>/` (`music.mp3`, `sfx/*.mp3`).
- `music`: `{file, volume, fadeIn, fadeOut, endVolume}`. `volume` ~0.16 = lebih kurang −16 dB di bawah suara; `endVolume` ialah kelantangan selepas suara tamat.
- `whooshOnCuts`: kelantangan `sfx/whoosh.mp3` pada setiap potongan babak (0 = tiada).
- `sfx`: `[{file, at, offset, volume}]`. `at` ialah frasa dalam words.json (bermula pada perkataan pertama yang sepadan) atau masa dalam saat.
SFX baharu elok dinormalkan dulu ke ~−20 LUFS dengan gain biasa supaya `volume` 0.5–0.9 sesuai.

Kalau suara dijana melalui ElevenLabs Flows (bukan API): letak MP3 di `public/topics/<id>/voice.mp3` dan transkrip Scribe di `topics/<id>/scribe_words.json`, kemudian `npm run words -- --topic=<id> --from-scribe=topics/<id>/scribe_words.json`.

## Gaya "Violet Flat"
Vektor flat 2D tanpa garis luar, shading 2 tona, glow ungu, bokeh, bintang berkelip. Palet dalam `src/theme.ts`. Font Montserrat ExtraBold (800). Kamera sentiasa push-in/pan. Potongan antara babak ialah hard cut.
