# 2026-11-30 — 3 video animasi — SIAP (pilihan A+)

Pengguna lulus "+ A, ditambah 2 SFX baharu". Suara 1 take setiap satu, 2 SFX baharu (cawan jatuh, air paip), muzik diguna semula. Kredit sebenar: ≈4,298.9 (lihat DAILY_PRODUCTION_REPORT.md).

Konsep sama seperti batch sebelum ini:
- Remotion `animasi/`, gaya Violet Flat SVG, avatar `dr-azren`, kit `src/topics/_kit/kit.tsx`.
- Struktur: hook → cerita → diagnosis → #1–#5 → pulih → penutup.
- Tiada CTA klinik. Papan tanda generik "KLINIK".
- Penutup pada skrin: "Video ini untuk pendidikan, bukan diagnosis."

**Topik yang dielakkan** (49 topik sudah dibuat di mana-mana branch): semua topik dalam PLAN 2026-11-29, ditambah hepatitis B, trauma banjir, gigi berlubang.

**Kaitan kalendar editorial:**
- 30 Nov: "HIV: ujian & rawatan moden" (sempena Hari AIDS Sedunia, 1 Dis) dan "Toxic positivity".
- Melecur kanak-kanak: cuti sekolah, lebih banyak masa di dapur (topik kanak-kanak di luar kalendar).

| # | Folder | Topic id | Tajuk | Watak (rekaan) | Aksara | Anggaran tempoh |
|---|---|---|---|---|---|---|
| 01 | VIDEO_01_KESIHATAN_HIV | `hiv-uji-rawat` | HIV Hari Ini: Uji, Rawat, Hidup Sihat | Encik Hafiz, 32, juruteknik | 1,421 | ~84–88 s |
| 02 | VIDEO_02_MENTAL_HEALTH_TOXIC_POSITIVITY | `toxic-positivity` | Toxic Positivity: Bila "Positif Je" Tak Membantu | Cik Nadia, 28, eksekutif pemasaran | 1,436 | ~85–89 s |
| 03 | VIDEO_03_KANAK_KANAK_MELECUR | `anak-melecur` | Anak Melecur: Air Paip, Bukan Ubat Gigi! | Adik Danish, 2 tahun, dan neneknya | 1,429 | ~84–88 s |

Skrip penuh: `VIDEO_0N_*/narration_script.txt`.

## Semakan fakta (perlu disemak doktor)

### 01 HIV
- **Sumber:** WHO *HIV and AIDS* fact sheet; WHO 2023 policy brief (viral suppression); CDC *Ways HIV is not transmitted*; NICHD.
  - Merebak melalui darah, seks, berkongsi jarum, ibu ke bayi.
  - Tidak merebak melalui pelukan, berkongsi makanan/perkakas, nyamuk.
  - Kebanyakan ujian mengesan antibodi, biasanya terbentuk dalam 28 hari; ujian pengesahan diperlukan.
  - Rawatan ART: virus tidak dapat dikesan → tidak berjangkit melalui seks (U=U).
- ⚠️ **Perlu disemak:**
  - CPG / garis panduan KKM terkini untuk ART dewasa (salinan KKM yang ditemui bertarikh 2011; konsensus MASHM 2022 tidak dapat dibaca). Ayat U=U ada dalam protokol farmasi KKM, bukan CPG klinikal.
  - Saringan HIV pra-perkahwinan di klinik kesihatan (percuma menurut portal kerajaan); ketersediaan kit ujian kendiri percuma belum disahkan.
  - Skrip sengaja tidak menyebut tempoh jendela tepat atau rawatan percuma.

### 02 Toxic positivity
- **Sumber:** Psychology Today (definisi, bukan istilah diagnosis); Campbell-Sills et al. 2006 (*Behaviour Research and Therapy*: menekan emosi menaikkan kadar jantung berbanding menerima emosi).
- ⚠️ **Perlu disemak:**
  - "Toxic positivity" bukan istilah klinikal; bukti kebanyakannya ulasan dan pendapat klinikal.
  - Ayat "boleh menambah tekanan, pada minda dan juga badan" berdasarkan kajian penekanan emosi.
  - Ambang "lebih dua minggu" diambil daripada kriteria kemurungan (CPG KKM *Management of Major Depressive Disorder*), sama seperti video sebelum ini.

### 03 Melecur kanak-kanak
- **Sumber:** NHS *Burns and scalds*; British Red Cross; WHO *Burns* fact sheet; RCH Melbourne *Burns and scalds*.
  - Air paip sejuk atau suam-suam kuku, 20 minit (NHS); bukan ais.
  - Jangan sapu krim, mentega, minyak, pes (WHO: paste, oil, turmeric; jangan ais).
  - Tanggalkan pakaian/barang kemas berhampiran kecuali yang melekat; tutup dengan plastik pembalut makanan; kekalkan hangat.
  - Melecur air panas paling kerap pada umur 0–4 tahun.
- ⚠️ **Perlu disemak:**
  - Tiada laman rasmi KKM / MyHealth tentang pertolongan cemas melecur yang ditemui. Larangan ubat gigi disokong oleh buku panduan Sunway (BM) dan WHO ("paste").
  - Kriteria "perlu ke klinik" dipermudahkan daripada NHS (melepuh, besar, muka, tangan, kemaluan).
  - Istilah "melecur tahap dua".

## Perkataan berisiko sebutan
- **01:** antiretroviral, antibodi, reaktif, HIV ("eic-ai-vi").
- **02:** toxic positivity (Inggeris), kaunselor.
- **03:** melepuh, mentega, kemaluan.

## Muzik & SFX
- **Muzik:** guna semula `jenis-nyamuk/music.mp3` (0 kredit).
- **SFX guna semula (0 kredit):**
  - Asas: whoosh, pop, sting, chime, slap.
  - Lain-lain: degupan jantung (01, keputusan reaktif), telefon (02, mesej kawan), tuang air (03, kopi tertumpah), percikan air (03, air paip).
- **SFX baharu (pilihan, 2 s, ~7 kredit setiap satu):**
  - 03: cawan seramik jatuh & berdenting.
  - 03: air paip mengalir.

## Anggaran kredit ElevenLabs (Higgsfield = 0)
- **A (~4,290):** suara sahaja (1,421 + 1,436 + 1,429). Muzik dan SFX diguna semula.
- **A+ (~4,300):** A ditambah 2 SFX baharu.
- **B (~5,590):** A ditambah 1 muzik baharu (~87 s) yang dikongsi ketiga-tiga video.

Scribe = 0 kredit.
