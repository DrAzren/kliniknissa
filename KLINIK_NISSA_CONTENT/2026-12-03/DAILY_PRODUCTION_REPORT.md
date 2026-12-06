# Daily production report — 2026-12-03 batch (produced 2026-12-03, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → recovery → "jangan tunggu… saya Doktor Azren".

The user approved option **A+** ("+ A, ditambah 2 SFX baharu"):
- New voice, 1 take each.
- **2 new short SFX:** door handle & lock (video 2), toilet flush (video 3).
- Music reused from `jenis-nyamuk`.

Topics were checked against all 55 earlier topics; none repeat. No helpline line. **No clinic CTA.** **Scheduled** on Metricool for Mon 7 Dec at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 10 icons: colon with polyp, sausage (processed meat), stool test tube, hand washing, door, repeat arrows, toilet, footstool, fruit, star. Topics registered in `src/topics/index.ts`: `kanser-usus`, `ocd`, `sembelit-anak`.

## Video 1 — VIDEO_01_KESIHATAN_KANSER_USUS (`kanser-usus`)
- **Topic:** "Kanser Usus: Saringan Mudah Mulai 50".
- **Story:** Encik Kamal (55, taxi driver, fictional) feels healthy apart from occasional bloating. A stool test kit at the health clinic is positive (hidden blood) → colonoscopy finds a polyp, removed before it became cancer.
- **Points:**
  - #1 one of the most common cancers in Malaysia; many found late
  - #2 warning signs: blood in stool, changed bowel habit, weight loss, tiredness
  - #3 age 50–75: regular stool screening test even without symptoms
  - #4 positive test or family history → doctor may suggest colonoscopy
  - #5 more vegetables & whole grains, less red & processed meat, active, stop smoking
- **Extra:** found early, treatment is more effective; Kamal now has follow-up checks and urges friends to screen.
- **Voice:** 1 take, 83.92 s (generation `mmw6GD3gcysIAI4NCYfy`), −14.8 LUFS, not leveled.
- **Duration / tech:** 84.48 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (83 MB → 67 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.1 dB.
- **SFX:** all reused (beep on the test kit, sting, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Sources: MOH CPG *Management of Colorectal Carcinoma* 2017 (screening 50–75, iFOBT), National Cancer Registry 2012–2016, IARC (processed/red meat).
  - Flagged: screening interval, warning-sign list, family-history criteria, polyp story.

## Video 2 — VIDEO_02_MENTAL_HEALTH_OCD (`ocd`)
- **Topic:** "OCD: Bukan Sekadar Suka Kemas".
- **Story:** A friend jokes "Saya OCD, suka kemas!". Cik Farah (22, university student, fictional) fears germs, washes her hands until the skin cracks, checks the door and stove many times, is often late and exhausted → doctor diagnoses obsessive-compulsive disorder.
- **Points:**
  - #1 obsession: repeated, unwanted thoughts or images that cause anxiety
  - #2 compulsion: acts repeated to reduce that anxiety (washing, checking, counting)
  - #3 not "liking things tidy"; takes time, disrupts work, study, relationships
  - #4 CBT with exposure and response prevention, medicine if needed
  - #5 family: support, not constant reassurance or joining rituals
- **Extra:** thoughts and rituals disrupting life → see a doctor; "Anda tidak keseorangan".
- **Voice:** 1 take, 85.84 s (generation `GAbzpsrKjAlggdILTIPg`). **Leveled locally** (see Notes).
- **Duration / tech:** 86.40 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (85 MB → 69 MB), AAC 48 kHz, **−14.3 LUFS**, TP −1.1 dB.
- **SFX:**
  - **New:** `sfx_lock.mp3` (on "memeriksa pintu").
  - Reused: tap water ("mencuci tangan"), tick ("lewat ke kelas"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NICE CG31, NHS *OCD*.
  - Flagged: family accommodation advice, "takes time" without a number, MOH guidance not checked, recovery time in the story.

## Video 3 — VIDEO_03_KANAK_KANAK_SEMBELIT (`sembelit-anak`)
- **Topic:** "Anak Sembelit: Bila Perlu Risau?".
- **Story:** Adik Aisyah (3, fictional) holds in stools since starting toilet training and rarely eats vegetables; hard, large stools only twice a week and tummy pain → doctor confirms constipation from withholding out of fear of pain.
- **Points:**
  - #1 signs: < 3 times a week, hard stool, pain, withholding
  - #2 enough water, fruit, vegetables, whole grains daily
  - #3 toilet routine: sit 5 minutes after meals, feet on a small stool
  - #4 praise effort; no scolding or forcing
  - #5 doctor may give a laxative; continue as advised even after relief
- **Extra:** red flags (since infancy, very bloated & vomiting, blood, weight loss) → see a doctor urgently.
- **Voice:** 1 take, 80.40 s (generation `1bG2CbVKShkSZVgIvT4M`). **Leveled locally** (see Notes).
- **Duration / tech:** 80.94 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (80 MB → 64 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.1 dB.
- **SFX:**
  - **New:** `sfx_flush.mp3` (on "dengan selesa").
  - Reused: sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Source: NICE CG99.
  - Flagged: "5 minutes" and footstool, laxative type & duration, simplified red-flag list.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `sfx_lock.mp3` / `sfx_flush.mp3` (new SFX; videos 2 and 3)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈4,201.9 credits** (estimate before approval: ~4,205 for option A+)
  - eleven_v4 TTS, 1 take each: 1,449.86 (kanser usus) + 1,388.86 (OCD) + 1,349.87 (sembelit) = 4,188.6
  - SFX ×2 (eleven_text_to_sound_v2, 2 s, 1 generation each): 6.67 + 6.67 = 13.3
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `aR76fPoI4RRQ6dAbwmwn`
- **Higgsfield:** 0 credits

## Notes
- **Voice leveling (local, 0 credits, no regeneration):** the OCD take (−16.6 LUFS) and the sembelit take (−16.1 LUFS) were quiet, so both `voice.mp3` files were leveled with ffmpeg two-pass `loudnorm` (linear, I −14, TP −1.5) to −14.7 / −14.5 LUFS, duration unchanged. Original takes kept in the session scratchpad.
- Layout checks on stills led to small fixes before render: the OCD intro speech bubble was moved, the OCD compulsion tile text was shortened, and the sembelit diagnosis stamp was resized.
- Disk space: 144 stale Remotion webpack bundles in `/tmp` (~20 GB, left by earlier renders) were deleted before rendering.
- Pronunciation could not be checked automatically. Please listen for: kolonoskopi, polip, obsesif kompulsif, OCD, kognitif, pelawas.
- The remaining credit balance could not be read (the ElevenLabs usage tool needs extra connector permission).

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-06 ~19:50: "cari waktu terbaik esok dan jadualkan hari ini". Scheduled today for tomorrow, Monday 7 Dec. Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Mon 7 Dec 10:10 | VIDEO_01 Kanser Usus | 456311525 | FB 10:00 is the top hour on Monday, TikTok 10:00 2nd |
| Mon 7 Dec 12:20 | VIDEO_03 Anak Sembelit | 456311734 | FB 12:00 2nd, TikTok 12:00 3rd; parents at lunch |
| Mon 7 Dec 18:10 | VIDEO_02 OCD | 456311995 | TikTok 18:00 is the top hour, IG 17:00–19:00 strongest; students & young adults after class/work |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. Medical review is still pending: please check before 10:10.
