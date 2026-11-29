# Daily production report — 2026-11-30 batch (produced 2026-11-29, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → recovery → "jangan tunggu… saya Doktor Azren".

The user approved option **A+** ("+ A, ditambah 2 SFX baharu"):
- New voice, 1 take each.
- **2 new short SFX:** cup clatter, running tap (both for video 3).
- Music reused from `jenis-nyamuk`.

Topics were checked against all 49 earlier topics; none repeat. No helpline line. **No clinic CTA.** **Scheduled** on Metricool for 30 Nov at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 14 icons: red ribbon, hug, mosquito, shield, ring, smile mask, ear, tap, toothpaste, butter, ice, burned hand, cling wrap, table with cloth. Topics registered in `src/topics/index.ts`: `hiv-uji-rawat`, `toxic-positivity`, `anak-melecur`.

## Video 1 — VIDEO_01_KESIHATAN_HIV (`hiv-uji-rawat`)
- **Topic:** "HIV Hari Ini: Uji, Rawat, Hidup Sihat" (ahead of World AIDS Day, 1 Dec).
- **Story:** Encik Hafiz (32, technician, fictional) and his fiancée take a pre-marital HIV screening at a government clinic. His result is reactive; a confirmatory test confirms he is living with HIV. The story deliberately says nothing about how he was infected.
- **Points:**
  - #1 spread via blood, sex, shared needles, mother to baby; not by hugging, sharing food or mosquito bites
  - #2 often no symptoms for years; testing is the only way to know
  - #3 testing is easy and confidential; test now if at risk, repeat after a recent exposure (antibodies may not have formed)
  - #4 daily antiretroviral treatment controls the virus and protects the immune system
  - #5 undetectable = untransmittable (sexual transmission)
- **Extra:** start treatment early; don't stop medication without a doctor's advice.
- **Voice:** 1 take, 86.48 s (generation `CUl4RzQwUmA6dPwqwt2J`).
- **Duration / tech:** 87.04 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (85 MB → 69 MB), AAC 48 kHz, **−14.6 LUFS**, TP −1.1 dB. Slightly below −14 because of the true-peak cap.
- **SFX:** all reused (beep, heartbeat, sting, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Sources: WHO fact sheet & 2023 viral-suppression brief, CDC, NICHD, MOH RVD pharmacy protocol, MyGOV pre-marital screening page.
  - Flagged: current MOH adult ART CPG not read (copy found is from 2011), testing window and MOH testing algorithm, "reactive" wording.

## Video 2 — VIDEO_02_MENTAL_HEALTH_TOXIC_POSITIVITY (`toxic-positivity`)
- **Topic:** "Toxic Positivity: Bila 'Positif Je' Tak Membantu".
- **Story:** Cik Nadia (28, marketing executive, fictional) is laid off. Friends tell her "Bersyukurlah, orang lain lagi susah." She smiles in public, cries alone, stops sharing and sleeps poorly → the doctor listens and explains that her feelings have been bottled up too long.
- **Points:**
  - #1 what toxic positivity is (forcing constant positivity, denying sadness)
  - #2 suppressing emotions doesn't make them go away; it can add stress to mind and body
  - #3 sadness, anger and disappointment are normal reactions to loss
  - #4 validate instead: "Saya faham, memang berat. Saya ada di sini." Listen first, advise later
  - #5 low mood or loss of interest > 2 weeks that disrupts life → see a doctor
- **Extra:** positivity is fine; honesty about feelings helps recovery.
- **Voice:** 1 take, 88.48 s (generation `8J7LlqboE3gPlVUEPFhX`).
- **Duration / tech:** 89.05 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (87 MB → 71 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.1 dB.
- **SFX:** all reused (phone, tick, sting, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Sources: Psychology Today, Campbell-Sills et al. 2006, MOH CPG MDD (2-week threshold).
  - Flagged: "toxic positivity" is not a clinical term; evidence is mainly reviews and clinical opinion.

## Video 3 — VIDEO_03_KANAK_KANAK_MELECUR (`anak-melecur`)
- **Topic:** "Anak Melecur: Air Paip, Bukan Ubat Gigi!".
- **Story:** Adik Danish (2, fictional) pulls a tablecloth and hot coffee spills onto his hand. His grandmother applies toothpaste; the skin gets redder and blisters → clinic: second-degree burn, toothpaste must be cleaned off first.
- **Points:**
  - #1 cool running tap water (not ice water) for 20 minutes
  - #2 remove clothing and jewellery nearby unless stuck to the skin
  - #3 no toothpaste, oil, butter or ice
  - #4 don't pop blisters; cover with cling film or a clean cloth; keep the child warm
  - #5 prevention: keep children out of the kitchen, hot drinks out of reach, avoid pull-able tablecloths
- **Extra:** in children, burns that blister, are large, or are on the face, hands or genitals → clinic immediately.
- **Voice:** 1 take, 82.32 s (generation `5WaBxjhZQW0uDfnW5zEr`). **Leveled locally** (see Notes).
- **Duration / tech:** 82.88 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (81 MB → 66 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.3 dB.
- **SFX:**
  - **New:** `sfx_cup.mp3` (on "secawan kopi"), `sfx_tap.mp3` (on "alirkan air").
  - Reused: sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NHS, British Red Cross, WHO burns fact sheet, RCH Melbourne, Sunway first-aid booklet (BM).
  - Flagged: no official MOH / MyHealth burn first-aid page found; "when to go to the clinic" list simplified from NHS; "tahap 2" wording.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `sfx_cup.mp3`, `sfx_tap.mp3` (new SFX; video 3)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈4,298.9 credits** (estimate before approval: ~4,300 for option A+)
  - eleven_v4 TTS, 1 take each: 1,420.86 (HIV) + 1,435.86 (toxic positivity) + 1,428.86 (melecur) = 4,285.6
  - SFX ×2 (eleven_text_to_sound_v2, 2 s, 1 generation each): 6.67 + 6.67 = 13.3
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `qnCF4saaE0wpO9JlI0fF`
- **Higgsfield:** 0 credits

## Notes
- Folder date is 2026-11-30 (next posting day); production happened on 2026-11-29.
- **Voice leveling (local, 0 credits, no regeneration):** the anak-melecur take came out quiet (−21.3 LUFS), so `voice.mp3` was leveled with ffmpeg two-pass `loudnorm` (linear, I −14, TP −1.5) to −14.9 LUFS, duration unchanged. Original take kept in the session scratchpad.
- A worker restart happened between the SFX estimate and the SFX run. The flow state was checked first (both SFX nodes `not_run`), so each SFX was generated exactly once.
- Pronunciation could not be checked automatically. Please listen for: antiretroviral, antibodi, reaktif, "toxic positivity", kaunselor, melepuh, mentega.
- The remaining credit balance could not be read (the ElevenLabs usage tool needs extra connector permission).

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-11-29 ~21:07: "cari waktu terbaik esok dan jadualkan esok". Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Mon 30 Nov 10:10 | VIDEO_01 HIV Hari Ini | 446411907 | FB 10:00 is the top hour on Monday, TikTok 10:00 2nd; eve of World AIDS Day |
| Mon 30 Nov 12:20 | VIDEO_03 Anak Melecur | 446423280 | FB 12:00 (2nd), TikTok 12:00 (3rd); parents at lunch, school holidays |
| Mon 30 Nov 18:10 | VIDEO_02 Toxic Positivity | 446500107 | TikTok 18:00 is the top hour, IG 18:00 strong; after-work slot for a mental health topic |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. A worker restart happened between posts 2 and 3; scheduled posts were checked before post 3, so there are no duplicates. Medical review is still pending: please check before 10:10.
