# Daily production report — 2026-12-11 batch (produced 2026-12-11, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → warning signs / help → recovery → closing "… Saya Doktor Azren".

The user approved option **A** ("A, ~4,415: suara sahaja, 1 take setiap video."):
- New voice, 1 take each, no retries.
- Music reused from `jenis-nyamuk`; all SFX reused (no new SFX).

Topics were checked against all 61 earlier topics on every branch; none repeat. No helpline number. **No clinic CTA.** **Scheduled** on Metricool for Mon 14 Dec at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 7 icons: comb, louse, nit, hot pack, squat lift, runner, group. Topics registered in `src/topics/index.ts`: `sakit-belakang`, `kesunyian`, `kutu-kepala`.

## Video 1 — VIDEO_01_KESIHATAN_SAKIT_BELAKANG (`sakit-belakang`)
- **Topic:** "Sakit Belakang: Rehat atau Bergerak?".
- **Story:** Encik Hafiz (40, fictional) drives 6 hours home for the school holidays and lifts a heavy bag from the car boot. Next morning his back is painful and stiff, so he just lies in bed → doctor confirms common back pain from muscle strain, no red flags.
- **Points:**
  - #1 most back pain is not serious and usually gets better in a few weeks
  - #2 keep moving; lying down too long slows recovery; walk slowly, do light work
  - #3 painkillers and a hot pack can help; ask a doctor or pharmacist which medicine suits you
  - #4 once pain eases, stretching and strengthening exercises help prevent it coming back
  - #5 lift with bent knees, close to the body, no twisting; on long drives stop every 2 hours
- **Extra:** go to the emergency unit for numbness around the groin, trouble controlling urine or bowels, leg weakness, or pain after a fall. Hafiz walks every morning and plays football with his son 2 weeks later.
- **Voice:** 1 take, 89.44 s (generation `J1PbNZz67oL8tFzesFfM`), −13.2 LUFS.
- **Duration / tech:** 90.00 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (89 MB → 71 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.7 dB.
- **SFX (all reused):** keys ("memandu enam jam"), thud ("beg berat"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NICE NG59, NHS *Back pain*.
  - Flagged: recovery time, medicine deliberately not named, lifting / 2-hour driving advice (common advice, not NG59), simplified emergency list, MOH guidance not checked.

## Video 2 — VIDEO_02_MENTAL_HEALTH_KESUNYIAN (`kesunyian`)
- **Topic:** "Kesunyian: Bila Sunyi Jadi Bahaya".
- **Story:** Cik Aina (27, fictional) works in the city far from family, lives alone and works from home. On weekends she scrolls her phone late into the night, rarely replies to friends, feels empty and sleeps badly → the doctor listens and explains prolonged loneliness (stamp reads "PENILAIAN DOKTOR", not "DIAGNOSIS").
- **Points:**
  - #1 loneliness is not just being alone; it is feeling cut off, even among many people
  - #2 very common: WHO says 1 in 6 people are lonely, most of all young people
  - #3 prolonged loneliness raises the risk of depression, heart disease, stroke and early death
  - #4 start small: contact one friend or relative today, join a class, volunteer
  - #5 cut endless scrolling; replace with real conversation, even a phone call
- **Extra:** loneliness with prolonged sadness, hopelessness or thoughts of self-harm → see a doctor and get help immediately (no helpline number, per the user). Aina joins a weekend running club and calls her mother every night.
- **Voice:** 1 take, 90.08 s (generation `MD1I7b2fkMEIqbjkgCIu`), −14.3 LUFS.
- **Duration / tech:** 90.64 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (89 MB → 72 MB), AAC 48 kHz, **−14.5 LUFS**, TP −1.1 dB.
- **SFX (all reused):** phone ("skrol telefon"), tick ("lewat malam"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Source: WHO Commission on Social Connection report (30 Jun 2025).
  - Flagged: loneliness is not a clinical diagnosis, "reduce scrolling" advice simplified, the safety line, MOH guidance not checked.

## Video 3 — VIDEO_03_KANAK_KANAK_KUTU_KEPALA (`kutu-kepala`)
- **Topic:** "Kutu Kepala: Bukan Kerana Kotor".
- **Story:** Adik Mira (7, fictional) has been scratching her head for 2 weeks and sleeps badly. Her mother parts her hair and finds small white eggs and something moving → doctor confirms head lice.
- **Points:**
  - #1 common in schoolchildren; spreads by head-to-head contact, not because of dirt
  - #2 signs: itchy scalp, white eggs stuck to hair (behind the ears, nape); treat only if live lice are seen
  - #3 wet combing: conditioner + fine-toothed lice comb, root to tip, every 3–4 days for 2 weeks
  - #4 lice medicine from the pharmacy can also be used; follow the instructions; ask the pharmacist for young children
  - #5 check the whole family; treat everyone with lice on the same day; no need to shave the head
- **Extra:** see a doctor for pus-filled scalp sores, a severe rash, or lice still present after treatment. Mira is lice-free after 2 weeks of wet combing.
- **Voice:** 1 take, 91.36 s (generation `aTsz8LxOVd9PrMVtKs0i`), −13.9 LUFS.
- **Duration / tech:** 91.95 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (91 MB → 73 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.0 dB.
- **SFX (all reused):** brush ("Sikat basah"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NHS *Head lice and nits* and *treatment*, Scottish Government guidance (2019), CDC.
  - Flagged: medicine not named (NHS no longer recommends permethrin), comb schedule simplified to every 3–4 days, "no need to shave", MOH guidance not checked.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈2,207.3 credits** (estimate before approval: ~4,415 for option A)
  - eleven_v4 TTS, 1 take each: 754.92 (sakit belakang) + 738.43 (kesunyian) + 713.93 (kutu kepala) = 2,207.28
  - SFX: 0 (all reused)
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `uRmpxHWL3rAD7Rw2BPFz`
- **Higgsfield:** 0 credits

## Notes
- TTS cost about 0.5 credit per character this time, so the bill came to about half the estimate.
- The render gain step brought all three to −14.0 to −14.5 LUFS; no separate voice leveling was needed.
- Layout checks on stills led to small fixes before render: the video 1 thumbnail kicker was shortened so it fits on one line, and the diagnosis stamps in videos 1 and 2 were resized and moved below the 3-line captions.
- Pronunciation could not be checked automatically. Please listen for: bonet, tuaman, kangkang, regangan, WHO, sukarelawan, perapi, tengkuk.

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-14 ~10:00: "Jadualkan hari ini". Scheduled for today, Monday 14 Dec. Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Mon 14 Dec 12:20 | VIDEO_03 Kutu Kepala | 466976649 | TikTok 12:00 2nd-best hour, FB 12:00 2nd; parents at lunch (10:00, the top hour, had already started when the request came in) |
| Mon 14 Dec 16:20 | VIDEO_01 Sakit Belakang | 466976865 | TikTok 16:00 strong, IG 16:00 among the top hours, FB steady; end of the work day |
| Mon 14 Dec 18:50 | VIDEO_02 Kesunyian | 466977027 | TikTok 18:00 top hour, IG 19:00 top hour; quieter evening viewing for a reflective topic |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. Medical review is still pending: please check before 12:20.
