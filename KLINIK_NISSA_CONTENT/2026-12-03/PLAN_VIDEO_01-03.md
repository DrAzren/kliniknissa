# 2026-12-03 — 3 video animasi — SIAP (pilihan A+ diluluskan: "+ A, ditambah 2 SFX baharu")

**Status:** dijana & dirender. ElevenLabs ≈4,201.9 kredit (anggaran A+ ~4,205): TTS 1,449.86 + 1,388.86 + 1,349.87; SFX lock 6.67 + flush 6.67. Higgsfield 0. Lihat `DAILY_PRODUCTION_REPORT.md`.

Konsep sama seperti batch sebelum ini:
- Remotion `animasi/`, gaya Violet Flat SVG, avatar `dr-azren`, kit `src/topics/_kit/kit.tsx`.
- Struktur: hook → cerita → diagnosis → #1–#5 → pulih → penutup.
- Tiada CTA klinik. Papan tanda generik "KLINIK".
- Penutup pada skrin: "Video ini untuk pendidikan, bukan diagnosis."

**Topik yang dielakkan** (55 topik sudah dibuat di mana-mana branch): semua topik dalam PLAN 2026-12-02, ditambah lemak perut, stres kewangan, cacar air.

**Kaitan kalendar editorial:**
- 3 Dis: "Saringan kesihatan tahunan" → dikhususkan kepada saringan kanser usus (ujian najis 50–75 tahun).
- 12 Nov: "OCD: lebih daripada suka kemas" (belum dibuat).
- Sembelit kanak-kanak: cuti sekolah, latihan tandas (topik kanak-kanak di luar kalendar).

| # | Folder | Topic id | Tajuk | Watak (rekaan) | Aksara | Anggaran tempoh |
|---|---|---|---|---|---|---|
| 01 | VIDEO_01_KESIHATAN_KANSER_USUS | `kanser-usus` | Kanser Usus: Saringan Mudah Mulai 50 | Encik Kamal, 55, pemandu teksi | 1,450 | ~85–89 s |
| 02 | VIDEO_02_MENTAL_HEALTH_OCD | `ocd` | OCD: Bukan Sekadar Suka Kemas | Cik Farah, 22, pelajar universiti | 1,389 | ~82–86 s |
| 03 | VIDEO_03_KANAK_KANAK_SEMBELIT | `sembelit-anak` | Anak Sembelit: Bila Perlu Risau? | Adik Aisyah, 3 tahun, dan ibunya | 1,350 | ~80–84 s |

Skrip penuh: `VIDEO_0N_*/narration_script.txt`.

## Semakan fakta (perlu disemak doktor)

### 01 Kanser usus
- **Sumber:** CPG KKM *Management of Colorectal Carcinoma* (dipetik dalam BMC Cancer 2023 & PMC 2022): saringan bagi dewasa 50–75 tahun walaupun tanpa simptom; KKM guna iFOBT (ujian najis imunokimia) di klinik kesihatan sejak 2014 secara oportunistik. Kanser kolorektal kanser paling kerap pada lelaki & kedua pada wanita di Malaysia; > 70% dikesan pada peringkat III–IV.
- ⚠️ **Perlu disemak:**
  - Kekerapan ujian ("secara berkala"; skrip sengaja tidak sebut tahunan).
  - Senarai tanda amaran & faktor risiko (nasihat lazim; CPG belum dibaca terus).
  - Cerita: polip ditemui & dibuang semasa kolonoskopi.

### 02 OCD
- **Sumber:** NICE CG31 (*Obsessive-compulsive disorder and body dysmorphic disorder*): CBT dengan pendedahan & pencegahan tindak balas (ERP); SSRI; gabungan bagi kes teruk.
- ⚠️ **Perlu disemak:**
  - Peranan keluarga ("bukan terus memberi jaminan atau mengikut ritual") — nasihat lazim, tidak disahkan daripada teks NICE yang dibaca.
  - "Memakan masa" tanpa angka (kriteria DSM > 1 jam sehari tidak disebut).
  - CPG / panduan KKM belum disemak.

### 03 Sembelit kanak-kanak
- **Sumber:** NICE CG99 (*Constipation in children and young people*): diagnosis berdasarkan ≥ 2 penemuan; tanda bahaya ("red flags") → rujuk segera, jangan rawat sebagai sembelit biasa; pengekalan 2018 tanpa perubahan.
- ⚠️ **Perlu disemak:**
  - "Kurang daripada 3 kali seminggu", rutin tandas selepas makan, bangku kaki, ubat pelawas diteruskan selepas lega — dari NICE CG99 tetapi butiran tidak dibaca terus.
  - Senarai tanda bahaya dipermudahkan.

## Perkataan berisiko sebutan
- **01:** kolonoskopi, polip, bijirin.
- **02:** obsesif kompulsif, OCD ("o-si-di"), kognitif.
- **03:** pelawas, sembelit.

## Muzik & SFX
- **Muzik:** guna semula `jenis-nyamuk/music.mp3` (0 kredit).
- **SFX guna semula (0 kredit):**
  - Asas: whoosh, pop, sting, chime, slap.
  - Lain-lain: bip (01, kit ujian), air paip (02, mencuci tangan), tick (02).
- **SFX baharu (pilihan, 2 s, ~7 kredit setiap satu):**
  - 02: tombol pintu & kunci diperiksa berulang kali.
  - 03: pam tandas (flush).

## Anggaran kredit ElevenLabs (Higgsfield = 0)
- **A (~4,190):** suara sahaja (1,450 + 1,389 + 1,350). Muzik dan SFX diguna semula.
- **A+ (~4,205):** A ditambah 2 SFX baharu.
- **B (~5,490):** A ditambah 1 muzik baharu (~87 s) yang dikongsi ketiga-tiga video.

Scribe = 0 kredit.
