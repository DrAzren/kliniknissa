# 2026-11-29 — 3 video animasi — SIAP (dihasilkan 29 Nov, pilihan A+)

Pengguna lulus "+ A, ditambah 2 SFX baharu". Suara 1 take setiap satu, 2 SFX baharu (hujan lebat & guruh, berus gigi), muzik diguna semula. Kredit sebenar: ≈4,142.9 (lihat DAILY_PRODUCTION_REPORT.md).

Konsep sama seperti batch sebelum ini:
- Remotion `animasi/`, gaya Violet Flat SVG, avatar `dr-azren`, kit `src/topics/_kit/kit.tsx`.
- Struktur: hook → cerita → diagnosis → #1–#5 → pulih → penutup.
- Tiada CTA klinik. Papan tanda generik "KLINIK".
- Penutup pada skrin: "Video ini untuk pendidikan, bukan diagnosis."

**Topik yang dielakkan** (46 topik sudah dibuat di mana-mana branch): semua topik dalam PLAN 2026-11-28, ditambah jatuh warga emas, senaman & mood, anak & skrin.

**Kaitan kalendar editorial:**
- 29 Nov: "Hepatitis B: saringan & vaksin" dan "Hati tak rasa sakit".
- 15 Nov: "PTSD selepas bencana banjir" (musim tengkujuh).
- Gigi berlubang kanak-kanak: cuti sekolah (topik kanak-kanak di luar kalendar).

| # | Folder | Topic id | Tajuk | Watak (rekaan) | Aksara | Anggaran tempoh |
|---|---|---|---|---|---|---|
| 01 | VIDEO_01_KESIHATAN_HEPATITIS_B | `hepatitis-b` | Hepatitis B: Senyap Tapi Merosakkan Hati | Encik Azman, 41, pemandu lori | 1,377 | ~80–84 s |
| 02 | VIDEO_02_MENTAL_HEALTH_TRAUMA_BANJIR | `trauma-banjir` | Trauma Selepas Banjir: Bila Perlu Bantuan? | Puan Salmah, 50, suri rumah | 1,414 | ~82–86 s |
| 03 | VIDEO_03_KANAK_KANAK_GIGI_BERLUBANG | `gigi-berlubang` | Gigi Berlubang Anak: Boleh Dicegah! | Adik Sofea, 4 tahun, dan ibunya | 1,339 | ~78–82 s |

Skrip penuh: `VIDEO_0N_*/narration_script.txt`.

## Semakan fakta (perlu disemak doktor)

### 01 Hepatitis B
- **Sumber:** WHO *Hepatitis B* fact sheet.
  - Merebak melalui darah/cecair badan, ibu ke bayi, seks, suntikan tidak selamat.
  - Jangkitan kronik boleh menyebabkan sirosis & kanser hati.
  - Vaksin bayi sejak lahir.
  - Hanya ~27% pesakit tahu status mereka (2024).
- ⚠️ **Perlu disemak:**
  - "Tidak merebak melalui makan bersama atau bersalam" (CDC; tidak dinyatakan dalam hasil WHO yang dibaca).
  - Proses derma darah → panggilan semula.
  - Selang pemantauan "setiap 6 bulan".
  - Garis panduan KKM / CPG Hepatitis B belum disemak.

### 02 Trauma selepas banjir
- **Sumber:** NICE NG116 (*PTSD*):
  - Kebanyakan simptom selepas trauma pulih tanpa intervensi.
  - Tanda berterusan > 1 bulan → pertimbang PTSD.
  - Rawatan: CBT berfokus trauma / EMDR.
  - *Debriefing* tidak disyorkan, jadi skrip tidak memaksa bercerita.
- ⚠️ **Perlu disemak:**
  - Ayat "tindak balas tekanan selepas trauma" (cerita 2 minggu, bukan diagnosis PTSD).
  - Garis panduan WHO *psychological first aid* belum dibaca.
  - Sumber KKM / MERCY.

### 03 Gigi berlubang kanak-kanak
- **Sumber:** ADA / AAPD (melalui sumber sekunder):
  - Ubat gigi berfluorida: secalit sebesar butir beras bawah 3 tahun, sebesar kacang pea 3 tahun ke atas.
  - Berus 2 kali sehari; pengawasan dewasa.
- ⚠️ **Perlu disemak:**
  - Garis panduan Program Kesihatan Pergigian KKM (lawatan pertama, jumlah ubat gigi).
  - "Sehingga 7 tahun".
  - Botol susu semasa tidur (nasihat lazim, belum disahkan daripada sumber yang dibaca).

## Perkataan berisiko sebutan
- **01:** antiviral, sirosis, "hepatitis B".
- **02:** pemindahan, trauma, kaunseling.
- **03:** berfluorida, pergigian.

## Muzik & SFX
- **Muzik:** guna semula `jenis-nyamuk/music.mp3` (0 kredit).
- **SFX guna semula (0 kredit):**
  - Asas: whoosh, pop, sting, chime, slap.
  - Lain-lain: bip, telefon (01), percikan / air (02), tick.
- **SFX baharu (pilihan, 2 s, ~7 kredit setiap satu):**
  - 02: hujan lebat & guruh.
  - 03: bunyi memberus gigi.

## Anggaran kredit ElevenLabs (Higgsfield = 0)
- **A (~4,130):** suara sahaja (1,377 + 1,414 + 1,339). Muzik dan SFX diguna semula.
- **A+ (~4,143):** A ditambah 2 SFX baharu.
- **B (~5,430):** A ditambah 1 muzik baharu (~82 s) yang dikongsi ketiga-tiga video.

Scribe = 0 kredit.
