# Daily production report — 2026-12-14 batch (produced 2026-12-14, branch `claude/upbeat-wozniak-5k7bfp`)
Three animated videos, same concept as previous batches:
- Remotion `animasi/`, Violet Flat SVG, avatar `dr-azren`.
- Structure: hook → story → diagnosis → #1–#5 → warning signs / help → recovery → closing "… Saya Doktor Azren".

The user approved with "OK jana, 1 take setiap video". No option was named, so this was taken as option **A** (same as the last batch):
- New voice, 1 take each, no retries.
- Music reused from `jenis-nyamuk`; all SFX reused (no new SFX).

Topics were checked against all 64 earlier topics on every branch; none repeat. No helpline number. **No clinic CTA.** **Not scheduled** on Metricool.

Shared code: `animasi/src/topics/_kit/kit.tsx` gained 4 icons: bladder, night lamp, sweating face, wet bed. Topics registered in `src/topics/index.ts`: `jangkitan-kencing`, `kebimbangan-sosial`, `kencing-malam`.

## Video 1 — VIDEO_01_KESIHATAN_JANGKITAN_KENCING (`jangkitan-kencing`)
- **Topic:** "Kencing Pedih: Jangkitan Saluran Kencing".
- **Story:** Puan Suraya (35, fictional) drives 8 hours home for the school holidays, drinking little and holding her urine. Next day it burns and stings, she keeps going to the toilet, and her urine is cloudy → a urine test confirms a bladder infection (cystitis).
- **Points:**
  - #1 women get it more easily because the urethra is shorter
  - #2 signs: burning/stinging when peeing, frequent urge, cloudy or smelly urine, lower tummy pain
  - #3 drink enough water and rest; paracetamol eases pain; mild infections sometimes clear on their own in a few days
  - #4 antibiotics only if a doctor advises; if given, finish the course as instructed
  - #5 prevention: don't hold urine, drink enough, wipe front to back, pee after sex
- **Extra:** see a doctor urgently for fever, shivering, flank pain, vomiting, blood in urine, or pregnancy. Pain gone 2 days later.
- **Voice:** 1 take, 85.68 s (generation `r6w4c4bBHouqTQBsSvmA`), −14.7 LUFS.
- **Duration / tech:** 86.25 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (71 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.1 dB.
- **SFX (all reused):** keys ("memandu lapan jam"), pour ("kurang minum", "Minum air"), flush ("asyik ke tandas"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NICE NG109, NHS *Cystitis* and *UTIs*.
  - Flagged: "clears on its own" applies only to mild infection in non-pregnant women; antibiotic wording vs local practice (KKM National Antimicrobial Guideline 2019 not read); prevention advice is common advice; simplified urgent list (men and children not mentioned).

## Video 2 — VIDEO_02_MENTAL_HEALTH_KEBIMBANGAN_SOSIAL (`kebimbangan-sosial`)
- **Topic:** "Kebimbangan Sosial: Lebih Daripada Pemalu".
- **Story:** Encik Faris (24, fictional), new at work. In meetings his heart races and his hands sweat; he worries people judge him, turns down the company dinner and drifts from colleagues → the doctor listens and explains social anxiety.
- **Points:**
  - #1 not just shyness: a strong, lasting fear of being judged
  - #2 signs: racing heart, sweating, trembling, blushing; worrying for days before an event
  - #3 avoiding brings short relief but makes the fear bigger over time
  - #4 small steps: greet one friend, slow breathing, focus on the conversation, not yourself
  - #5 talking therapy, especially CBT, works best; medicine sometimes helps
- **Extra:** see a doctor if it disrupts work or study, or if you also feel low (no helpline number, per the user). Faris attends the year-end dinner after a few therapy sessions.
- **Voice:** 1 take, 91.36 s (generation `1GA6iO9t9IhuubXZobI1`), −17.1 LUFS (a quieter take than usual).
- **Duration / tech:** 92.00 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (76 MB), AAC 48 kHz, **−14.0 LUFS**, TP −0.9 dB.
- **Audio fix:** the render's gain step stopped at −15.3 LUFS (true-peak limit), so the final audio was re-normalized with two-pass `loudnorm` (I −14, TP −1.0, linear); video stream copied unchanged.
- **SFX (all reused):** heart ("jantungnya berdebar", "jantung berdebar"), phone ("Jemputan"), sting, pop on #1–#5, chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NICE CG159, NHS *Social anxiety*.
  - Flagged: "small steps" is a simplified CBT principle; medicine deliberately not named; CBT availability in Malaysia; MOH guidance not checked.

## Video 3 — VIDEO_03_KANAK_KANAK_KENCING_MALAM (`kencing-malam`)
- **Topic:** "Kencing Malam: Bukan Salah Anak".
- **Story:** Adik Amir (7, fictional) refuses to sleep at his grandmother's during the school holidays because he still wets the bed. His father has scolded him and he is withdrawn → the doctor says Amir is healthy; this is ordinary bedwetting.
- **Points:**
  - #1 common in children; not laziness or stubbornness; the body is not yet ready to hold urine in deep sleep
  - #2 don't scold or punish; praise effort, not only dry nights
  - #3 drink enough during the day (~6–8 cups); avoid caffeinated and fizzy drinks
  - #4 pee before bed; easy night access to the toilet with a small night light
  - #5 after age 5 a doctor can help with a bedwetting alarm, or medicine if suitable
- **Extra:** see a doctor if wetting returns after 6 dry months, pain when peeing, constant thirst, or daytime wetting. Amir is dry a few weeks after using the alarm and sleeps at his grandmother's.
- **Voice:** 1 take, 89.92 s (generation `WR7dMjnUHSwZZtooiWwb`), −13.6 LUFS.
- **Duration / tech:** 90.47 s, 1080×1920, 30 fps, H.264 2-pass 6.4 Mbps (75 MB), AAC 48 kHz, **−14.0 LUFS**, TP −1.5 dB.
- **SFX (all reused):** tick ("Hampir setiap pagi"), sting, pop on #1–#5, alarm ("alat penggera"), chime, whoosh.
- **Medical review:** PENDING.
  - Sources: NICE CG111, NHS *Bedwetting*.
  - Flagged: simplified cause; "praise effort" wording; "after age 5" (NICE does not exclude younger children on age alone; medicine usually over 7); alarm availability in Malaysia; MOH guidance not checked.

## Files per video
- `final_video.mp4`
- `thumbnail.png` + `.jpg`
- `voiceover.mp3`
- `music.mp3` (reused)
- `narration_script.txt`
- `caption_facebook.txt`, `caption_instagram.txt`, `caption_tiktok.txt` (no hashtags)
- `storyboard.md`
- `medical_references.md`
- `schedule_status.json` (READY_NOT_SCHEDULED)

## Usage (verified from tool responses)
- **ElevenLabs:** **≈2,219.3 credits** (estimate before approval: ~4,439 for option A)
  - eleven_v4 TTS, 1 take each: 719.93 (jangkitan kencing) + 757.92 (kebimbangan sosial) + 741.43 (kencing malam) = 2,219.28
  - SFX: 0 (all reused)
  - Music: 0 (reused)
  - Scribe ×3: 0
  - ElevenLabs Flow: `y3XxMRvOrlk1sRvk86r3`
- **Higgsfield:** 0 credits

## Notes
- TTS again cost about 0.5 credit per character, so the bill was about half the estimate.
- This container's Chromium path differs from earlier sessions; renders used `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell` (no code change).
- Layout checks on stills led to small fixes before render: the diagnosis stamps were moved below the 2-line captions and resized, the "Wanita lebih mudah" title was moved down under a 3-line caption, small grid labels were enlarged, and a red heart icon on a red tile was moved to a navy tile so it shows.
- Pronunciation could not be checked automatically. Please listen for: pundi, cebok, menggigil, parasetamol, menggeletar, kognitif, gementar, tilam, kafein, penggera, degil.

## Scheduling (Metricool, brand Klinik Nissa, Asia/Kuala_Lumpur)
Requested 2026-12-22 ~17:15: "Jadualkan hari ini". These videos had not been scheduled before (status was READY_NOT_SCHEDULED; no Metricool post for these topics existed). Scheduled for today, Tuesday 22 Dec. Facebook Reel + Instagram Reel (shown on feed) + TikTok (public), auto-publish, caption = `caption_instagram.txt`, custom thumbnail. AI-generated label OFF (IG `isAiGenerated`, TikTok `isAigc`), commercial content OFF (TikTok own brand / third party), TikTok auto-music OFF. Made-for-kids: not applicable (no YouTube on this brand).

| Time (MYT) | Video | Metricool post id | Why this slot |
|---|---|---|---|
| Tue 22 Dec 18:20 | VIDEO_01 Jangkitan Kencing | 480119460 | TikTok 18:00 best hour left today, FB 18:00 still strong; after work |
| Tue 22 Dec 19:50 | VIDEO_02 Kebimbangan Sosial | 480119998 | IG 19:00 top hour of the day, FB and TikTok 19:00 still good; quieter evening viewing |
| Tue 22 Dec 20:50 | VIDEO_03 Kencing Malam | 480120325 | TikTok and FB 20:00 still solid; parents at home around the children's bedtime |

The day's top hours (10:00, 12:00) had already passed when the request came in. Media uploaded to the user's Higgsfield storage (free `media_upload`, 0 credits); sizes on Higgsfield and on Metricool's own storage verified equal to the local files. Medical review is still pending: please check before 18:20.
