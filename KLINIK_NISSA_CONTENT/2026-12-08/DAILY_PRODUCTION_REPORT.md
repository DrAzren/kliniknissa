# Daily production report — 2026-12-08 batch (produced 2026-12-08, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → recovery → "jangan tunggu… saya Doktor Azren".

The user approved option **A+** ("A+"):
- New voice, 1 take each.
- **2 new short SFX:** bare footsteps on a floor (video 1), album page turn (video 2).
- Music reused from `jenis-nyamuk`.

Topics were checked against all 58 earlier topics; none repeat. No helpline line. **No clinic CTA.** **Scheduled** on Metricool for Wed 9 Dec at the user's request (see below).

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 6 icons: mirror, glucometer, flower, Quran (rehal), otoscope, cotton bud. Topics registered in `src/topics/index.ts`: `kaki-diabetes`, `kesedihan-berpanjangan`, `sakit-telinga-anak`.

## Video 1 — VIDEO_01_KESIHATAN_KAKI_DIABETES (`kaki-diabetes`)
- **Topic:** "Kaki Diabetes: Periksa Setiap Hari".
- **Story:** Pak Karim (62, retiree, fictional) has had diabetes for 10 years and walks barefoot at home. A blister on his sole goes unnoticed; a week later it is red, swollen and smelly → doctor confirms nerve damage and an infected wound.
- **Points:**
  - #1 long-term high blood sugar damages nerves & blood vessels; numb feet, wounds not felt
  - #2 check feet every day (wounds, blisters, redness, swelling); use a mirror for the sole
  - #3 never barefoot, even indoors; comfortable shoes; check inside shoes first
  - #4 wash daily, dry between toes, cut nails straight, no soaking in hot water
  - #5 control blood sugar, stop smoking, foot check at the clinic at least once a year
- **Extra:** wound not healing, red, swollen, pus, smell → see a doctor urgently; Karim heals after a few weeks and now checks his feet every night.
- **Voice:** 1 take, 89.20 s (generation `q4ZAaW84NhXCxJEYoX2L`), −15.5 LUFS, not leveled.
- **Duration / tech:** 89.77 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (90 MB → 71 MB), AAC 48 kHz, **−14.6 LUFS**, TP −1.1 dB.
- **SFX:**
  - **New:** `sfx_footsteps.mp3` (on "berkaki ayam di rumah").
  - Reused: sting, pop on #1–#5, splash ("Cuci kaki"), chime, whoosh.
- **Medical review:** PENDING.
  - Sources: MOH CPG *Management of Diabetic Foot* (2nd ed., 2018), IWGDF 2019, MOH CPG *T2DM* (2020, annual foot screening).
  - Flagged: daily check & mirror, daily care details, simplified infection signs, healing time in the story.

## Video 2 — VIDEO_02_MENTAL_HEALTH_KESEDIHAN (`kesedihan-berpanjangan`)
- **Topic:** "Kesedihan Berpanjangan: Bila Rindu Tak Reda".
- **Story:** Puan Rohani (58, fictional) lost her husband 8 months ago. She still cries daily, rarely leaves the house, avoids relatives and sleeps badly; her son says "Mak bukan macam dulu" → doctor explains prolonged grief.
- **Points:**
  - #1 sadness after loss is normal; comes and goes; usually eases with time
  - #2 prolonged grief: longing and thoughts of the deceased persist > 6 months and disrupt daily life
  - #3 basics: enough sleep, regular meals, move every day
  - #4 don't hold it in: talk to family, friends or a counsellor
  - #5 grief-focused talking therapy helps; the doctor also assesses for depression
- **Extra:** grief too heavy or thoughts of self-harm → get help immediately (no helpline number, per the user). Rohani returns to her Quran class and smiles when remembering him.
- **Voice:** 1 take, 83.92 s (generation `woA8QFbiJnasCI3BhfNP`), −15.2 LUFS, not leveled.
- **Duration / tech:** 84.48 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (84 MB → 67 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.4 dB.
- **SFX:**
  - **New:** `sfx_page.mp3` (end of the Rohani scene).
  - Reused: rain (intro), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: WHO ICD-11 6B42 *Prolonged grief disorder*, NHS *Grief*, PGD treatment reviews.
  - Flagged: 6 months (ICD-11) vs 12 months (DSM-5-TR), the safety line, MOH guidance not checked, recovery time.

## Video 3 — VIDEO_03_KANAK_KANAK_SAKIT_TELINGA (`sakit-telinga-anak`)
- **Topic:** "Sakit Telinga Anak: Perlu Antibiotik?".
- **Story:** Adik Hana (3, fictional) has had a cold for 3 days with a blocked nose. At night she has a fever, cries in pain and keeps holding her right ear → doctor confirms a middle-ear infection (acute otitis media).
- **Points:**
  - #1 often follows a cold; signs: ear pain, fever, fussiness, poor sleep
  - #2 most recover in 3 days (sometimes up to a week) even without antibiotics
  - #3 paracetamol or ibuprofen, dosed by age or weight
  - #4 antibiotics only if the doctor advises; nothing (cotton bud, oil) in the ear
  - #5 see the doctor again if no change after 3 days or fluid comes out of the ear
- **Extra:** emergency signs: swelling behind the ear, stiff neck, very weak & drowsy. Hana's fever breaks after 3 days.
- **Voice:** 1 take, 79.52 s (generation `BfbKt9Z2Z9mCpy2XxPAR`), −14.5 LUFS, not leveled.
- **Duration / tech:** 80.11 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (78 MB → 64 MB), AAC 48 kHz, **−14.6 LUFS**, TP −1.1 dB.
- **SFX:** all reused (cough, tick, sting, pop on #1–#5, chime, whoosh).
- **Medical review:** PENDING.
  - Source: NICE NG91 (2018, updated 2022).
  - Flagged: immediate-antibiotic criteria not mentioned, "nothing in the ear" advice, simplified emergency list, MOH guidance not checked.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `sfx_footsteps.mp3` / `sfx_page.mp3` (new SFX; videos 1 and 2)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈4,246.9 credits** (estimate before approval: ~4,248 for option A+)
  - eleven_v4 TTS, 1 take each: 1,465.85 (kaki) + 1,430.86 (kesedihan) + 1,336.87 (telinga) = 4,233.6
  - SFX ×2 (eleven_text_to_sound_v2, 2 s, 1 generation each): 6.67 + 6.67 = 13.3
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `I8aTdbuk5hftKdg9GIIt`
- **Higgsfield:** 0 credits

## Notes
- No voice leveling was needed this time; the render gain step brought all three to −14.0 to −14.6 LUFS.
- Layout checks on stills led to small fixes before render: the long diagnosis stamps (videos 2 and 3) were resized to fit, and Hana got her hair bow on the thumbnail.
- Pronunciation could not be checked automatically. Please listen for: lepuh, berkaki ayam, bernanah, kaunselor, mengaji, parasetamol, ibuprofen, kebah.

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-09 ~09:35: "cari waktu terbaik dan jadualkan hari ini". Scheduled for today, Wednesday 9 Dec. Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Wed 9 Dec 10:15 | VIDEO_01 Kaki Diabetes | 460190360 | TikTok 10:00 is the top hour on Wednesday, FB 10:00 2nd |
| Wed 9 Dec 12:20 | VIDEO_03 Sakit Telinga Anak | 460190521 | FB 12:00 is the top hour, TikTok 12:00 3rd; parents at lunch |
| Wed 9 Dec 18:20 | VIDEO_02 Kesedihan Berpanjangan | 460190656 | TikTok 18:00 2nd, IG 15:00–19:00 strongest; quieter evening viewing for a reflective topic |

Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits; sizes verified equal to local files); Metricool copied it to its own storage. Medical review is still pending: please check before 10:15.
