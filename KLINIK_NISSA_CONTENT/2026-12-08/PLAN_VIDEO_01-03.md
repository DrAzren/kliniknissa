# 2026-12-08 — 3 video animasi — SIAP (pilihan A+ diluluskan: "A+")

**Status:** dijana & dirender. ElevenLabs ≈4,247.0 kredit (anggaran A+ ~4,248): TTS 1,465.85 + 1,430.86 + 1,336.87; SFX footsteps 6.67 + page 6.67. Higgsfield 0. Lihat `DAILY_PRODUCTION_REPORT.md`.

Konsep sama seperti batch sebelum ini:
- Remotion `animasi/`, gaya Violet Flat SVG, avatar `dr-azren`, kit `src/topics/_kit/kit.tsx`.
- Struktur: hook → cerita → diagnosis → #1–#5 → pulih → penutup.
- Tiada CTA klinik. Papan tanda generik "KLINIK". Tiada talian bantuan.
- Penutup pada skrin: "Video ini untuk pendidikan, bukan diagnosis."

**Topik yang dielakkan** (58 topik sudah dibuat di mana-mana branch): semua topik dalam PLAN 2026-12-03, ditambah kanser usus, OCD, sembelit anak. Disemak juga dengan topik di branch lain (hipoglisemia, teh ais & diabetes, gout, batu karang, asma, influenza, denggi, kencing tikus, sleep apnea, panik, BPD, bipolar jenis 2, halusinasi).

**Kaitan kalendar editorial:**
- 12 Nov: "Diabetes & kaki: penjagaan harian" (belum dibuat).
- 22 Nov: "Kesedihan (grief) yang berpanjangan" (belum dibuat); hujung tahun, ramai mengenang yang telah pergi.
- Sakit telinga kanak-kanak: musim tengkujuh & selesema, cuti sekolah (topik kanak-kanak di luar kalendar).

| # | Folder | Topic id | Tajuk | Watak (rekaan) | Aksara | Anggaran tempoh |
|---|---|---|---|---|---|---|
| 01 | VIDEO_01_KESIHATAN_KAKI_DIABETES | `kaki-diabetes` | Kaki Diabetes: Periksa Setiap Hari | Pak Karim, 62, pesara | 1,466 | ~85–89 s |
| 02 | VIDEO_02_MENTAL_HEALTH_KESEDIHAN | `kesedihan-berpanjangan` | Kesedihan Berpanjangan: Bila Rindu Tak Reda | Puan Rohani, 58, balu, dan anaknya | 1,431 | ~85–90 s |
| 03 | VIDEO_03_KANAK_KANAK_SAKIT_TELINGA | `sakit-telinga-anak` | Sakit Telinga Anak: Perlu Antibiotik? | Adik Hana, 3 tahun, dan ibunya | 1,337 | ~79–83 s |

Skrip penuh: `VIDEO_0N_*/narration_script.txt`.

## Semakan fakta (perlu disemak doktor)

### 01 Kaki diabetes
- **Sumber:** CPG KKM *Management of Diabetic Foot* (edisi ke-2, 2018; MaHTAS): pencegahan ulser melalui kawalan metabolik dan kasut pencegahan; pakai kasut di dalam & luar rumah bagi kaki berisiko. IWGDF 2019: periksa kaki berisiko secara kerap, periksa kasut & stoking. CPG KKM *Management of T2DM* (2020): saringan kaki sekurang-kurangnya setahun sekali.
- ⚠️ **Perlu disemak:**
  - "Periksa kaki setiap hari" dan "guna cermin" (IWGDF / NHS; teks penuh CPG 2018 tidak dibaca terus).
  - Potong kuku lurus, jangan rendam kaki dalam air panas, keringkan celah jari (nasihat lazim).
  - Tanda luka dijangkiti (merah, bengkak, bernanah, berbau) dipermudahkan.

### 02 Kesedihan berpanjangan
- **Sumber:** WHO ICD-11 *Prolonged grief disorder* (6B42): rindu / fikiran berterusan tentang arwah sekurang-kurangnya 6 bulan selepas kematian, melebihi norma budaya, menjejaskan fungsi (DSM-5-TR guna 12 bulan). Rawatan: terapi khusus kesedihan (cth. PGDT, CBT berfokus kesedihan).
- ⚠️ **Perlu disemak:**
  - Skrip guna "lebih enam bulan" (ICD-11), bukan 12 bulan (DSM-5-TR).
  - "Doktor juga akan menilai jika ada kemurungan" dan baris keselamatan "fikiran untuk mencederakan diri, dapatkan bantuan segera" (tanpa nombor talian, mengikut arahan).
  - Panduan / CPG KKM berkaitan belum disemak.

### 03 Sakit telinga anak (otitis media akut)
- **Sumber:** NICE NG91 (*Otitis media (acute): antimicrobial prescribing*, 2018, kemas kini 2022): kebanyakan pulih dalam ~3 hari (kadang-kadang hingga seminggu) tanpa antibiotik; parasetamol atau ibuprofen ikut umur / berat; antibiotik serta-merta bagi cecair keluar dari telinga atau bawah 2 tahun dengan jangkitan kedua-dua telinga; rujuk segera jika jangkitan teruk / komplikasi (mastoiditis, meningitis).
- ⚠️ **Perlu disemak:**
  - "Jangan masukkan putik kapas, minyak, atau apa-apa ke dalam telinga" (nasihat lazim NHS).
  - Senarai tanda kecemasan dipermudahkan (bengkak belakang telinga, leher keras, sangat lemah / mengantuk).
  - Panduan KKM untuk otitis media kanak-kanak belum disemak.

## Perkataan berisiko sebutan
- **01:** neuropati (tidak disebut), lepuh, berkaki ayam, bernanah.
- **02:** kaunselor, mengaji, arwah.
- **03:** parasetamol, ibuprofen, antibiotik, kebah.

## Muzik & SFX
- **Muzik:** guna semula `jenis-nyamuk/music.mp3` (0 kredit).
- **SFX guna semula (0 kredit):**
  - Asas: whoosh, pop, sting, chime, slap.
  - Lain-lain: beep (01, meter gula), splash (01, cuci kaki), rain (02, suasana sedih), cough (03, selesema), tick (03, malam).
- **SFX baharu (pilihan, 2 s, ~7 kredit setiap satu):**
  - 01: tapak kaki berkaki ayam di lantai.
  - 02: helaian album gambar diselak.

## Anggaran kredit ElevenLabs (Higgsfield = 0)
- **A (~4,234):** suara sahaja (1,466 + 1,431 + 1,337). Muzik dan SFX diguna semula.
- **A+ (~4,248):** A ditambah 2 SFX baharu.
- **B (~5,530):** A ditambah 1 muzik baharu (~87 s) yang dikongsi ketiga-tiga video.

Scribe = 0 kredit.
