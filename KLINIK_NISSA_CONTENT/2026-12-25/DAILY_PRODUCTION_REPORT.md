# Daily production report — 2026-12-25 batch (produced 2026-12-25, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos in a **new style: every human face is a 3D avatar built in code**, as the user asked.
- Remotion `animasi/` with three.js scenes (`src/avatar3d/`), 1080×1920. No AI images, no Higgsfield credits.
- Dr. Azren follows the user's own character sheet on Higgsfield ("Dr. Azren – Spread Positivity"): side-parted hair, round glasses, teal scrubs, stethoscope, watch. Used as a visual reference only.
- Structure unchanged: hook → story → doctor's finding → #1–#5 → warning signs / help → recovery → closing "… Saya Doktor Azren".

The user approved option **A+** on 2026-12-25: new voice (1 take each, no retries) plus 2 new SFX; music and other SFX reused.

Topics were checked against every earlier topic on every branch; none repeat. No helpline number. **No clinic CTA.** Scheduled on Metricool for 30 Dec 2026 (see *Scheduling* below).

## Video 1 — VIDEO_01_KESIHATAN_BERHENTI_MEROKOK (`berhenti-merokok`)
- **Topic:** "Berhenti Merokok: Kenapa Azam Selalu Tewas?" (New Year resolutions).
- **Story:** Encik Zaki (38, fictional) resolves to quit every New Year, switches to vaping and still cannot stop. His son asks why he always coughs → the doctor explains nicotine addiction.
- **Points:**
  - #1 the first 3 days are hardest; usually eases within 3–4 weeks
  - #2 cravings come in waves and usually pass in 3–5 minutes
  - #3 counselling and nicotine patches or gum improve the odds
  - #4 know the triggers; tell the family the quit date
  - #5 one slip is not failure
- **Extra:** urgent care for chest pain, breathlessness or coughing blood; heart-attack risk about half after 1 smoke-free year. Three months later Zaki runs with his son.
- **Voice:** 1 take, 91.17 s (generation `NWHB2zTtlKFSK2i2kS9y`), −14.0 LUFS.
- **Duration / tech:** 91.70 s, 1080×1920, 30 fps, H.264 6.4 Mbps (76 MB), AAC 48 kHz, **−13.8 LUFS**, TP −1.9 dB.
- **SFX:** lighter (new); sting, cough, pop, tick, pour, siren, heart, footsteps, chime, whoosh (reused).
- **Medical review:** PENDING.
  - Flagged: nicotine replacement does not suit everyone (pregnancy, heart disease) and the video does not say so (the FB and IG captions do); trigger advice is common advice; the video does not recommend vaping to quit (NHS UK differs); simplified emergency list; the on-screen stamp says "DIAGNOSIS: KETAGIH NIKOTIN".

## Video 2 — VIDEO_02_MENTAL_HEALTH_DEMENSIA (`demensia`)
- **Topic:** "Demensia: Bukan Sekadar Pelupa".
- **Story:** Mak Rokiah (72, fictional): her daughter Aida comes home for the holidays and notices a burnt pot and mixed-up grandchildren's names; one evening Mak Rokiah cannot find her way home → the doctor confirms dementia.
- **Points:**
  - #1 not normal ageing: misplacing keys is ordinary, getting lost on a familiar road is a sign
  - #2 not only memory: word-finding, confusion about time and place, changed behaviour
  - #3 don't guess: depression, thyroid problems, low B12 or medicine effects can look the same, and some are treatable
  - #4 don't argue: short sentences, time to answer, steady routine
  - #5 care for the carer too
- **Extra:** sudden confusion is an emergency. No cure yet, but treatment and support help. Aida labels the cupboards and cooks with her mother.
- **Voice:** 1 take, 90.28 s (generation `dPbiRjAcUD2DSkbDuGfd`), −14.4 LUFS.
- **Duration / tech:** 90.80 s, 1080×1920, 30 fps, H.264 6.3 Mbps (74 MB), AAC 48 kHz, **−13.8 LUFS**, TP −2.0 dB.
- **SFX (all reused):** fry, sting, pop, keys, tick, siren, heart, chime, whoosh.
- **Medical review:** PENDING.
  - Flagged: "1 in 10" comes from news reports on NHMS 2025, not the original report; "don't argue" and "keep a routine" are common advice; medicines not named; dementia is a brain disease placed in the Mental Health slot.

## Video 3 — VIDEO_03_KANAK_KANAK_TAKUT_KE_SEKOLAH (`takut-ke-sekolah`)
- **Topic:** "Anak Takut ke Sekolah: Bukan Mengada" (the 2027 school year starts on 4 January).
- **Story:** Adik Damia (7, fictional) starts Year 1. Her tummy hurts every school morning and she clings to her mother at the gate, but it disappears at weekends → no physical illness; separation anxiety.
- **Points:**
  - #1 the pain is real even when worry causes it; don't laugh
  - #2 practise early: visit the school, try the uniform, sleep early
  - #3 short goodbye; say when you will be back; don't slip away
  - #4 don't keep the child home long; work with the teacher, go back step by step
  - #5 ask gently: bullying, the toilet, or lessons may be the reason
- **Extra:** see a doctor if the fear lasts more than 4 weeks or affects eating and sleep; urgent check if tummy pain comes with fever or vomiting. Damia and her mother draw a small heart on their palms; in week 3 she waves by herself.
- **Voice:** 1 take, 85.79 s (generation `R8RxYIQvRNyJ8mmacql3`), −17.0 LUFS (a quieter take than usual).
- **Duration / tech:** 86.30 s, 1080×1920, 30 fps, H.264 6.4 Mbps (71 MB), AAC 48 kHz, **−13.8 LUFS**, TP −1.4 dB.
- **SFX:** school bell (new); alarm, pop, sting, footsteps, tick, brush, heart, chime, whoosh (reused).
- **Audio balance:** the voice take is about 3 dB quieter than usual, so music and SFX were lowered by 3 dB and the finished mix was raised to about −14 LUFS with a peak limiter.
- **Medical review:** PENDING.
  - Flagged: "more than 4 weeks" follows clinical criteria (some sources advise 2–3 weeks); uniform, early sleep and "don't slip away" are common advice; serious bullying not covered; the stamp says "PENILAIAN DOKTOR", not "DIAGNOSIS"; "Ibu datang pukul 1" is only an example time.

MOH guidance was **not read** for any of the three: the MOH pages could not be opened (CPG *Management of Dementia* 2021, CPG *Treatment of Tobacco Use Disorder* 2016).

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg` (3D cover)
- `voiceover.mp3`
- `music.mp3` (reused)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈2,231.9 credits** (estimate before approval: ~4,465 for option A+)
  - eleven_v4 TTS, 1 take each: 745.93 (berhenti merokok) + 751.92 (demensia) + 727.43 (takut ke sekolah) = 2,225.28
  - New SFX: 3.33 (lighter) + 3.33 (school bell) = 6.66
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `K1rduiLagavMzCVsMyIs`
- **Higgsfield:** 0 credits

## Notes
- 3D rendering is slower than the old 2D style because this machine has no GPU. `scripts/chunks.ts` renders 8-second parts in 4 processes, then joins them; `scripts/shots.ts` makes quick contact sheets for layout checks.
- Every shot was checked on stills, and the finished parts were checked again on frames taken from the rendered video.
- Pronunciation could not be checked automatically. Please listen for: nikotin, vape, pencetus, tampalan, tergelincir; demensia, tiroid, vitamin B dua belas, labelkan, penuaan; mengada, uniform, dibuli, cemas.

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-29 ~15:30: "Jadualkan esok". Scheduled for the next day, Wednesday 30 Dec. Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Wed 30 Dec 10:15 | VIDEO_01 Berhenti Merokok | 491718785 | TikTok 10:00 top hour of the day, FB 10:00 second best |
| Wed 30 Dec 12:20 | VIDEO_03 Takut ke Sekolah | 491720171 | FB and IG 12:00 top hour of the day; parents on lunch break, school opens on Monday 4 Jan |
| Wed 30 Dec 18:20 | VIDEO_02 Demensia | 491722571 | TikTok 18:00 second best, IG 18:00 strong; families at home after work |

10:00, 12:00 and 18:00 are the three best hours of the day when the three networks are combined. Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits); Metricool's own copies of the videos and covers were downloaded and are byte-identical to the local files. No other post was scheduled for these topics. Medical review is still pending: please check before 10:15.
