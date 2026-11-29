# Daily production report — 2026-11-29 batch (branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → recovery → "jangan tunggu… saya Doktor Azren".

The user approved option **A+** ("+ A, ditambah 2 SFX baharu"):
- New voice, 1 take each.
- **2 new short SFX:** heavy rain & thunder, toothbrushing.
- Music reused from `jenis-nyamuk`.

Topics were checked against all 46 earlier topics; none repeat. No helpline line. **No clinic CTA.** **Scheduled** on Metricool for 29 Nov at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 9 icons: liver, blood bag, razor, handshake, rain cloud, flood, tooth (healthy/decayed), toothbrush, candy. Topics registered in `src/topics/index.ts`: `hepatitis-b`, `trauma-banjir`, `gigi-berlubang`.

## Video 1 — VIDEO_01_KESIHATAN_HEPATITIS_B (`hepatitis-b`)
- **Topic:** "Hepatitis B: Senyap Tapi Merosakkan Hati".
- **Story:** Encik Azman (41, lorry driver, fictional) donates blood for the first time and feels well. A week later he is called back: his screening test is positive → chronic hepatitis B.
- **Points:**
  - #1 spread via blood & body fluids (mother to baby, sex, shared needles/razors); not by sharing meals or shaking hands
  - #2 often no symptoms; chronic infection can silently lead to cirrhosis or liver cancer
  - #3 blood test, especially with a family history or during pregnancy
  - #4 vaccine protects: babies from birth, at-risk adults ask a doctor
  - #5 controllable: regular monitoring, antivirals if needed, avoid alcohol
- **Extra:** if positive, no shame; family and partner should be tested and vaccinated.
- **Voice:** 1 take, 85.28 s (generation `jbmROeEzQA2QlxLnRl1r`).
- **Duration / tech:** 85.85 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (87 MB → 68 MB), AAC 48 kHz, **−14.0 LUFS**.
- **SFX:** all reused (beep, phone, sting, slap, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Sources: WHO fact sheet & 2024 guidelines, CDC / NSW Health.
  - Flagged: "not spread by sharing meals/handshakes", blood-donor recall process, "every 6 months" monitoring, MOH CPG Hepatitis B not yet checked.

## Video 2 — VIDEO_02_MENTAL_HEALTH_TRAUMA_BANJIR (`trauma-banjir`)
- **Topic:** "Trauma Selepas Banjir: Bila Perlu Bantuan?".
- **Story:** Puan Salmah (50, homemaker, fictional) was evacuated when her house flooded two weeks ago. Since then heavy rain makes her heart race; she has nightmares, poor sleep and flashbacks of rising water → doctor explains a post-traumatic stress reaction.
- **Points:**
  - #1 fear, sadness and poor sleep after a disaster are normal; most improve within weeks
  - #2 restore routine (sleep, meals, daily activities)
  - #3 stay connected; don't force yourself to talk before you are ready
  - #4 limit repeated disaster news and videos
  - #5 warning signs: nightmares, flashbacks, avoidance, hypervigilance for > 1 month and disrupting life
- **Extra:** effective treatment exists (trauma-focused talking therapy).
- **Voice:** 1 take, 84.48 s (generation `bVEz5FvyWavWRIv4VwXr`). **Leveled locally** (see Notes).
- **Duration / tech:** 85.03 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (82 MB → 67 MB), AAC 48 kHz, **−14.4 LUFS**, TP −1.1 dB. Slightly below −14 because of the true-peak cap.
- **SFX:**
  - **New:** `sfx_rain.mp3` (heavy rain & thunder, on "hujan lebat").
  - Reused: water splash, tick, sting, slap, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Source: NICE NG116 (PTSD). Psychological debriefing is not recommended, so the script does not push people to retell the event.
  - Flagged: the term "tindak balas tekanan selepas trauma" at 2 weeks (not a PTSD diagnosis), WHO psychological first aid not read directly, MOH / MERCY sources.

## Video 3 — VIDEO_03_KANAK_KANAK_GIGI_BERLUBANG (`gigi-berlubang`)
- **Topic:** "Gigi Berlubang Anak: Boleh Dicegah!".
- **Story:** Adik Sofea (4, fictional) falls asleep with a milk bottle every night and loves sweets. Her front teeth discolour and she cries when eating → dental clinic confirms multiple cavities.
- **Points:**
  - #1 baby teeth matter (eating, speech, space for adult teeth)
  - #2 brush twice daily with fluoride toothpaste: rice-grain smear under 3, pea-size from 3
  - #3 parents help and supervise brushing until at least 7
  - #4 no sleeping with milk bottle or sweet drinks; cut sweets and sugary drinks
  - #5 first dental visit when the first tooth appears or before age 1; regular check-ups
- **Extra:** toothache or discoloured teeth → see a dentist promptly.
- **Voice:** 1 take, 81.84 s (generation `gMRdx3cQpcgS4I7AmFYe`). **Leveled locally** (see Notes).
- **Duration / tech:** 82.41 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (82 MB → 66 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.1 dB.
- **SFX:**
  - **New:** `sfx_brush.mp3` (toothbrushing).
  - Reused: sting, slap, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: ADA / AAPD (via secondary sources), NHS general advice.
  - Flagged: MOH Oral Health Programme toothpaste amounts and first-visit age, "until 7 years", bottle-at-bedtime advice not confirmed from the sources read.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `sfx_rain.mp3` / `sfx_brush.mp3` (new SFX; videos 2 and 3)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈4,142.9 credits** (estimate before approval: ~4,143 for option A+)
  - eleven_v4 TTS, 1 take each: 1,376.86 (hepatitis B) + 1,413.86 (trauma banjir) + 1,338.87 (gigi berlubang) = 4,129.6
  - SFX ×2 (eleven_text_to_sound_v2, 2 s, 1 generation each): 6.67 + 6.67 = 13.3
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `LaYhsXkZ6QSndXFpSC2S`
- **Higgsfield:** 0 credits

## Notes
- **Voice leveling (local, 0 credits, no regeneration):** the trauma-banjir take (−19.6 LUFS) and the gigi-berlubang take (−16.5 LUFS) were quiet and peaky, so the first renders came out at −16.9 and −15.1 LUFS. Both `voice.mp3` files were leveled with ffmpeg two-pass `loudnorm` (linear, I −14, TP −1.5) to −14.9 / −14.7 LUFS, duration unchanged, then the videos were re-rendered (final −14.4 / −14.0 LUFS). Original takes kept in the session scratchpad.
- Pronunciation could not be checked automatically. Please listen for: antiviral, sirosis, "hepatitis B", pemindahan, kaunseling, berfluorida, pergigian.
- The remaining credit balance could not be read (the ElevenLabs usage tool needs extra connector permission).

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-11-29 ~09:04: "cari waktu terbaik hari ini dan jadualkan". Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Sun 29 Nov 10:10 | VIDEO_01 Hepatitis B | 445983361 | FB 10:00 and TikTok 10:00 are the top hours on Sunday; ties to the 29 Nov hepatitis B calendar item |
| Sun 29 Nov 12:20 | VIDEO_03 Gigi Berlubang Anak | 445985543 | TikTok 12:00 (2nd), FB 12:00 (2nd); parents free at weekend lunchtime |
| Sun 29 Nov 18:10 | VIDEO_02 Trauma Selepas Banjir | 445992356 | IG 18:00 is the top hour, TikTok and FB 18:00 strong; calmer evening slot for a mental health topic |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. Medical review is still pending: please check before 10:10 today.
