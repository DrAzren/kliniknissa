# 2026-12-02 — 3 video animasi — SIAP (pilihan A+)

Pengguna lulus "+ A, ditambah 2 SFX baharu". Suara 1 take setiap satu, 2 SFX baharu (pita pengukur, syiling & resit), muzik diguna semula. Kredit sebenar: ≈4,094.9 (lihat DAILY_PRODUCTION_REPORT.md).

Konsep sama seperti batch sebelum ini:
- Remotion `animasi/`, gaya Violet Flat SVG, avatar `dr-azren`, kit `src/topics/_kit/kit.tsx`.
- Struktur: hook → cerita → diagnosis → #1–#5 → pulih → penutup.
- Tiada CTA klinik. Papan tanda generik "KLINIK".
- Penutup pada skrin: "Video ini untuk pendidikan, bukan diagnosis."

**Topik yang dielakkan** (52 topik sudah dibuat di mana-mana branch): semua topik dalam PLAN 2026-11-30, ditambah HIV, toxic positivity, anak melecur. "Makan besar & gastrik" (kalendar 2 Dis) tidak dipilih kerana bertindih dengan refluks asid.

**Kaitan kalendar editorial:**
- 2 Dis: "Stres hujung tahun & kewangan".
- 13 Nov / 4 Dis: "Lilitan pinggang lebih penting daripada BMI?", "Kencing manis & perayaan" (musim makan besar hujung tahun).
- Cacar air kanak-kanak: cuti sekolah (topik kanak-kanak di luar kalendar).

| # | Folder | Topic id | Tajuk | Watak (rekaan) | Aksara | Anggaran tempoh |
|---|---|---|---|---|---|---|
| 01 | VIDEO_01_KESIHATAN_LEMAK_PERUT | `lemak-perut` | Lemak Perut: Ukur Pinggang Anda | Encik Rosli, 45, penyelia kilang | 1,442 | ~85–89 s |
| 02 | VIDEO_02_MENTAL_HEALTH_STRES_KEWANGAN | `stres-kewangan` | Stres Kewangan Hujung Tahun | Puan Aini, 38, kerani, ibu 3 anak | 1,324 | ~78–82 s |
| 03 | VIDEO_03_KANAK_KANAK_CACAR_AIR | `cacar-air` | Cacar Air Anak: Jaga Gatal, Elak Jangkitan | Adik Irfan, 5 tahun, dan ibunya | 1,316 | ~78–82 s |

Skrip penuh: `VIDEO_0N_*/narration_script.txt`.

## Semakan fakta (perlu disemak doktor)

### 01 Lemak perut
- **Sumber:** CPG KKM *Management of Obesity* (Edisi ke-2, 2023):
  - Lilitan pinggang digunakan untuk menilai lemak perut (Evidence Level B).
  - ≥ 90 cm lelaki, ≥ 80 cm wanita dikaitkan dengan risiko komorbiditi lebih tinggi (Evidence Level C).
  - Perubahan tingkah laku & gaya hidup ialah rawatan barisan pertama.
- ⚠️ **Perlu disemak:**
  - Cara mengukur (titik tengah antara rusuk terbawah dan puncak tulang pinggul, hujung hembusan nafas) ikut protokol WHO; semak dengan CPG.
  - "Turun 5–10% berat badan memberi manfaat" (nasihat lazim CPG obesiti; halaman tepat belum dibaca).
  - 150 minit seminggu (WHO / CPG).

### 02 Stres kewangan
- **Sumber:** Richardson, Elliott & Roberts 2013, *Clinical Psychology Review* (meta-analisis 65 kajian: hutang berkait dengan kemurungan OR 2.77, gangguan mental OR 3.24; arah sebab-akibat tidak jelas). Kementerian Kewangan: khidmat nasihat & pengurusan kredit AKPK adalah percuma.
- ⚠️ **Perlu disemak:**
  - Ayat "hutang berkait dengan risiko kemurungan dan kebimbangan" (kebimbangan disebut secara umum).
  - Skrip suara sebut "agensi kerajaan" sahaja; nama AKPK hanya pada skrin & kapsyen (elak salah sebut).
  - Ambang "lebih 2 minggu" ikut kriteria kemurungan (CPG KKM MDD).

### 03 Cacar air
- **Sumber:** NHS *Chickenpox* (rawatan & simptom); NI Direct.
  - Berjangkit 1–2 hari sebelum bintik muncul sehingga semua lepuh kering berkuping (lazimnya ~5 hari selepas bintik).
  - Parasetamol untuk demam; jangan ibuprofen kecuali atas nasihat doktor (risiko jangkitan kulit serius).
  - Losyen kalamin, mandi, baju longgar, potong kuku.
  - Jauhkan daripada ibu mengandung, bayi baru lahir, orang lemah imun.
- ⚠️ **Perlu disemak:**
  - Larangan aspirin (sindrom Reye; nasihat lazim).
  - Tempoh inkubasi dalam cerita (2 minggu).
  - Ketersediaan vaksin cacar air di Malaysia (tidak dalam Program Imunisasi Kebangsaan; pilihan di klinik swasta). Garis panduan KKM belum disemak.

## Perkataan berisiko sebutan
- **01:** sentimeter, diabetes, rusuk.
- **02:** kerani, perjudian, kaunseling.
- **03:** parasetamol, ibuprofen, aspirin, kalamin, cacar air.

## Muzik & SFX
- **Muzik:** guna semula `jenis-nyamuk/music.mp3` (0 kredit).
- **SFX guna semula (0 kredit):**
  - Asas: whoosh, pop, sting, chime, slap.
  - Lain-lain: bip (01, saringan), goreng (01, makanan bergoreng), telefon & tick (02). Video 03 guna SFX asas sahaja.
- **SFX baharu (pilihan, 2 s, ~7 kredit setiap satu):**
  - 01: pita pengukur ditarik & dilepaskan.
  - 02: syiling & resit (bunyi duit).

## Anggaran kredit ElevenLabs (Higgsfield = 0)
- **A (~4,080):** suara sahaja (1,442 + 1,324 + 1,316). Muzik dan SFX diguna semula.
- **A+ (~4,095):** A ditambah 2 SFX baharu.
- **B (~5,380):** A ditambah 1 muzik baharu (~87 s) yang dikongsi ketiga-tiga video.

Scribe = 0 kredit.
