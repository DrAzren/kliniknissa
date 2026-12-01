# Daily production report — 2026-12-02 batch (produced 2026-12-01, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → recovery → "jangan tunggu… saya Doktor Azren".

The user approved option **A+** ("+ A, ditambah 2 SFX baharu"):
- New voice, 1 take each.
- **2 new short SFX:** measuring tape (video 1), coins & receipt (video 2).
- Music reused from `jenis-nyamuk`.

Topics were checked against all 52 earlier topics; none repeat. "Makan besar & gastrik" (calendar 2 Dec) was skipped because it overlaps with refluks asid. No helpline line. **No clinic CTA.** **Scheduled** on Metricool for 2 Dec at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 10 icons: measuring tape, belly, healthy plate, wallet, coins, credit card, dice, lotion bottle, nail clipper, pregnant woman. Topics registered in `src/topics/index.ts`: `lemak-perut`, `stres-kewangan`, `cacar-air`.

## Video 1 — VIDEO_01_KESIHATAN_LEMAK_PERUT (`lemak-perut`)
- **Topic:** "Lemak Perut: Ukur Pinggang Anda".
- **Story:** Encik Rosli (45, factory supervisor, fictional) eats big meals through the holidays; his trousers get tight. At a health screening his waist is 96 cm and his blood sugar is rising → excess abdominal fat, raising diabetes and heart disease risk.
- **Points:**
  - #1 fat around abdominal organs is more dangerous (diabetes, hypertension, heart disease)
  - #2 waist ≥ 90 cm (men) / ≥ 80 cm (women) = higher risk
  - #3 how to measure (between lowest rib and hip bone, after breathing out)
  - #4 cut sugar, sweet drinks, fried food; half the plate vegetables
  - #5 ≥ 150 min activity a week, less sitting
- **Extra:** losing 5–10% of body weight already helps.
- **Voice:** 1 take, 85.68 s (generation `KC2oqNIOyTkicK5VZgC2`).
- **Duration / tech:** 86.25 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (85 MB → 68 MB), AAC 48 kHz, **−14.3 LUFS**, TP −1.1 dB.
- **SFX:**
  - **New:** `sfx_tape.mp3` (on "lilitan pinggangnya" and "letak pita").
  - Reused: beep, fry, sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Source: MOH CPG *Management of Obesity* 2023 (waist cut-offs, Evidence Level C; waist for abdominal fat, Level B).
  - Flagged: measuring protocol (WHO STEPS), "5–10%" page in the CPG not read.

## Video 2 — VIDEO_02_MENTAL_HEALTH_STRES_KEWANGAN (`stres-kewangan`)
- **Topic:** "Stres Kewangan Hujung Tahun".
- **Story:** Puan Aini (38, clerk, mother of 3, fictional) faces school fees, new school supplies and credit card debt at once. She sleeps poorly, snaps at her children and has daily headaches → doctor explains prolonged stress from financial pressure.
- **Points:**
  - #1 debt is linked to depression and anxiety; it is not weakness
  - #2 list income, spending and debts
  - #3 talk to partner or family
  - #4 free financial counselling from a government agency (AKPK on screen and in captions only)
  - #5 avoid illegal lenders, gambling and alcohol
- **Extra:** poor sleep, low mood or hopelessness > 2 weeks → see a doctor.
- **Voice:** 1 take, 76.72 s (generation `DfvOwWbfoVBEEJXFiwmm`). **Leveled locally** (see Notes).
- **Duration / tech:** 77.27 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (78 MB → 61 MB), AAC 48 kHz, **−14.5 LUFS**, TP −1.0 dB.
- **SFX:**
  - **New:** `sfx_coins.mp3` (on "belanja bertambah" and "hutang kad").
  - Reused: tick, sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: Richardson et al. 2013 meta-analysis, Ministry of Finance (AKPK free), MOH CPG MDD (2-week threshold).
  - Flagged: "anxiety" wording (meta-analysis reports mental disorder and depression ORs).

## Video 3 — VIDEO_03_KANAK_KANAK_CACAR_AIR (`cacar-air`)
- **Topic:** "Cacar Air Anak: Jaga Gatal, Elak Jangkitan".
- **Story:** Adik Irfan (5, fictional) gets a fever two weeks after a kindergarten friend has chickenpox; red spots turn into itchy blisters → doctor confirms chickenpox.
- **Points:**
  - #1 very contagious from 1–2 days before the spots until all blisters dry; rest at home
  - #2 paracetamol for fever; no ibuprofen unless a doctor advises; no aspirin
  - #3 ease the itch: lukewarm bath, calamine lotion, loose clothes
  - #4 keep nails short to prevent skin infection and scars
  - #5 keep away from pregnant women, newborns and people with weak immunity
- **Extra:** warning signs (red painful skin around blisters, breathing difficulty, very drowsy, not drinking) → doctor urgently; vaccine available, ask a doctor.
- **Voice:** 1 take, 78.88 s (generation `xataKPMdvFlG8jPENDfA`). **Leveled locally** (see Notes).
- **Duration / tech:** 79.44 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (79 MB → 63 MB), AAC 48 kHz, **−14.1 LUFS**, TP −1.1 dB.
- **SFX:** all reused (slap, sting, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Sources: NHS chickenpox (symptoms & treatment), NI Direct.
  - Flagged: aspirin advice (Reye syndrome), incubation in the story, MOH vaccine guidance (not in the National Immunisation Programme).

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `sfx_tape.mp3` / `sfx_coins.mp3` (new SFX; videos 1 and 2)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈4,094.9 credits** (estimate before approval: ~4,095 for option A+)
  - eleven_v4 TTS, 1 take each: 1,441.86 (lemak perut) + 1,323.87 (stres kewangan) + 1,315.87 (cacar air) = 4,081.6
  - SFX ×2 (eleven_text_to_sound_v2, 2 s, 1 generation each): 6.67 + 6.67 = 13.3
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `0oeRMhX9zJwwr73bD1Gk`
- **Higgsfield:** 0 credits

## Notes
- Folder date is 2026-12-02 (next posting day); production happened on 2026-12-01.
- **Voice leveling (local, 0 credits, no regeneration):** the stres-kewangan take (−16.5 LUFS) and the cacar-air take (−15.8 LUFS) were quiet, so both `voice.mp3` files were leveled with ffmpeg two-pass `loudnorm` (linear, I −14, TP −1.5) to −14.6 / −14.5 LUFS, duration unchanged. Original takes kept in the session scratchpad.
- A worker restart happened between the SFX estimate and the SFX run. The flow state was checked first (both SFX nodes `not_run`), so each SFX was generated exactly once.
- The first render attempt failed with "no space left on device". Old intermediate renders in `animasi/out/` (git-ignored; final videos already committed in `KLINIK_NISSA_CONTENT`) were deleted to free 3.7 GB, then the three videos were rendered again.
- Pronunciation could not be checked automatically. Please listen for: sentimeter, rusuk, kerani, parasetamol, ibuprofen, kalamin.
- The remaining credit balance could not be read (the ElevenLabs usage tool needs extra connector permission).

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-01 ~13:20: "cari waktu terbaik esok dan jadualkan esok". Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Wed 2 Dec 10:10 | VIDEO_01 Lemak Perut | 448873562 | TikTok 10:00 is the top hour on Wednesday, FB 10:00 2nd |
| Wed 2 Dec 12:20 | VIDEO_03 Cacar Air Anak | 448873693 | FB 12:00 is the top hour, TikTok 12:00 3rd; parents at lunch, school holidays |
| Wed 2 Dec 18:10 | VIDEO_02 Stres Kewangan | 448873828 | TikTok 18:00 2nd, IG 18:00 strong; after-work slot for a money & mental health topic |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. Medical review is still pending: please check before 10:10.
