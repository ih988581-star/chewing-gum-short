#!/usr/bin/env python3
"""
100% Free Audio & Word-Synced Caption Generator for Chewing Gum 3D Short.
- Generates quirky cartoon background music (bgm.wav) and SFX using pure Python.
- Generates Hindi neural voiceover per scene using edge-tts (hi-IN-MadhurNeural).
- Writes exact word-by-word timing into src/data/captions.json.
"""

import asyncio
import json
import math
import os
import random
import struct
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
CAPTIONS_PATH = ROOT / "src" / "data" / "captions.json"
AUDIO_DIR.mkdir(parents=True, exist_ok=True)
CAPTIONS_PATH.parent.mkdir(parents=True, exist_ok=True)

FPS = 24
SAMPLE_RATE = 44100
TOTAL_SECONDS = 35.0
VOICE = "hi-IN-MadhurNeural"

SCENES = [
    {
        "id": "hook",
        "startFrame": 0,
        "endFrame": 58,
        "hindi": "अरे भाई! गम निगल ली तो क्या होगा?",
        "words": ["Arre", "bhai!", "Gum", "nigal", "li", "to", "kya", "hoga?"],
        "rate": "+28%",
        "pitch": "+12Hz",
        "volume": "+15%",
    },
    {
        "id": "mouth",
        "startFrame": 58,
        "endFrame": 139,
        "hindi": "रुक जाओ! अभी सीधा अंदर चलते हैं!",
        "words": ["Ruk", "jao,", "abhi", "seedha", "andar", "chalte", "hain!"],
        "rate": "+24%",
        "pitch": "+14Hz",
        "volume": "+10%",
    },
    {
        "id": "throat",
        "startFrame": 139,
        "endFrame": 235,
        "hindi": "ये गम गले की फिसलन भरी नली से नीचे गिरती है,",
        "words": ["Ye", "gum", "gale", "ki", "phislan", "bhari", "nali", "se", "neeche", "girti", "hai,"],
        "rate": "+25%",
        "pitch": "+8Hz",
        "volume": "+8%",
    },
    {
        "id": "stomach",
        "startFrame": 235,
        "endFrame": 355,
        "hindi": "और सीधी तुम्हारे पेट में छपाक से कूद जाती है!",
        "words": ["aur", "seedhi", "tumhare", "pet", "mein", "chhapaak", "se", "kood", "jaati", "hai!"],
        "rate": "+24%",
        "pitch": "+18Hz",
        "volume": "+15%",
    },
    {
        "id": "acid",
        "startFrame": 355,
        "endFrame": 492,
        "hindi": "पेट का तेज़ाब इसे तोड़ने की कोशिश करता है... पर रबड़ जैसी ये गम हज़म ही नहीं होती!",
        "words": ["Pet", "ka", "tezaab", "ise", "todne", "ki", "koshish", "karta", "hai,", "par", "rabad", "jaisi", "ye", "gum", "hazam", "hi", "nahi", "hoti!"],
        "rate": "+26%",
        "pitch": "+10Hz",
        "volume": "+12%",
    },
    {
        "id": "myth",
        "startFrame": 492,
        "endFrame": 588,
        "hindi": "तो क्या ये सच में सात साल तक पेट में चिपकी रहेगी?!",
        "words": ["To", "kya", "ye", "sach", "mein", "7", "SAAL", "tak", "pet", "mein", "chipki", "rahegi?"],
        "rate": "+20%",
        "pitch": "+24Hz",
        "volume": "+22%",
    },
    {
        "id": "reveal",
        "startFrame": 598,
        "endFrame": 739,
        "hindi": "बिल्कुल नहीं दोस्त! तुम्हारा पेट इसे धकेल कर दो तीन दिन में बाहर निकाल देता है!",
        "words": ["Bilkul", "nahi", "dost!", "Tumhara", "pet", "ise", "dhakel", "kar", "2-3", "DIN", "mein", "baahar", "nikaal", "deta", "hai!"],
        "rate": "+28%",
        "pitch": "+18Hz",
        "volume": "+20%",
    },
    {
        "id": "loop",
        "startFrame": 739,
        "endFrame": 840,
        "hindi": "पर ज़्यादा मत निगलना... वरना फिर सोचते रह जाओगे!",
        "words": ["Par", "zyaada", "mat", "nigalna,", "warna", "phir", "sochte", "reh", "jaaoge..."],
        "rate": "+22%",
        "pitch": "+12Hz",
        "volume": "+12%",
    },
]


def save_wav(path: Path, samples: list[float], sr: int = SAMPLE_RATE) -> None:
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def generate_bgm() -> None:
    """Bouncy, funny cartoon marimba + pizzicato bass loop (35s)."""
    n_samples = int(TOTAL_SECONDS * SAMPLE_RATE)
    samples = [0.0] * n_samples
    bpm = 132.0
    beat = 60.0 / bpm

    # Playful quirky C major comedy melody (frequencies in Hz)
    notes = [
        261.63, 329.63, 392.00, 329.63, 349.23, 392.00, 440.00, 392.00,
        523.25, 440.00, 392.00, 329.63, 293.66, 329.63, 349.23, 293.66,
    ]
    bass_notes = [130.81, 130.81, 146.83, 196.00, 174.61, 196.00, 130.81, 196.00]

    total_steps = int(TOTAL_SECONDS / (beat * 0.5))
    for step in range(total_steps):
        t0 = step * beat * 0.5
        i0 = int(t0 * SAMPLE_RATE)
        freq = notes[step % len(notes)]
        dur = beat * 0.42
        length = min(int(dur * SAMPLE_RATE), n_samples - i0)
        for i in range(length):
            t = i / SAMPLE_RATE
            env = math.exp(-t * 14.0) * (1.0 - math.exp(-t * 220.0))
            val = (
                math.sin(2.0 * math.pi * freq * t) * 0.7
                + math.sin(2.0 * math.pi * freq * 2.0 * t) * 0.2
            )
            samples[i0 + i] += val * env * 0.16

        # Bouncy pizzicato bass on quarter beats
        if step % 2 == 0:
            bfreq = bass_notes[(step // 2) % len(bass_notes)]
            bdur = beat * 0.45
            blen = min(int(bdur * SAMPLE_RATE), n_samples - i0)
            for i in range(blen):
                t = i / SAMPLE_RATE
                env = math.exp(-t * 10.0) * (1.0 - math.exp(-t * 160.0))
                samples[i0 + i] += math.sin(2.0 * math.pi * bfreq * t) * env * 0.22

        # Soft woodblock tick on offbeats
        if step % 2 == 1:
            tlen = min(int(0.05 * SAMPLE_RATE), n_samples - i0)
            for i in range(tlen):
                t = i / SAMPLE_RATE
                env = math.exp(-t * 80.0)
                samples[i0 + i] += math.sin(2.0 * math.pi * 1120.0 * t) * env * 0.06

    # Smooth fade-out only very last 0.15s so loop transition is clean
    fade_len = int(0.15 * SAMPLE_RATE)
    for i in range(fade_len):
        samples[n_samples - 1 - i] *= i / fade_len

    save_wav(AUDIO_DIR / "bgm.wav", samples)


def generate_sfx() -> None:
    rng = random.Random(42)

    # 1. Whoosh
    dur = 0.36
    n = int(dur * SAMPLE_RATE)
    whoosh = []
    prev = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        env = math.sin(math.pi * p) ** 1.6
        noise = rng.uniform(-1.0, 1.0)
        cutoff = 0.04 + 0.28 * math.sin(math.pi * p)
        prev = prev + cutoff * (noise - prev)
        tone = math.sin(2.0 * math.pi * (180.0 + 420.0 * p) * t) * 0.12
        whoosh.append((prev * 0.9 + tone) * env * 0.65)
    save_wav(AUDIO_DIR / "sfx_whoosh.wav", whoosh)

    # 2. Pop
    dur = 0.14
    n = int(dur * SAMPLE_RATE)
    pop = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 320.0 + 680.0 * math.exp(-t * 28.0)
        env = math.exp(-t * 32.0) * (1.0 - math.exp(-t * 450.0))
        pop.append(math.sin(2.0 * math.pi * freq * t) * env * 0.72)
    save_wav(AUDIO_DIR / "sfx_pop.wav", pop)

    # 3. Gulp
    dur = 0.28
    n = int(dur * SAMPLE_RATE)
    gulp = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        freq = 280.0 - 150.0 * math.sin(math.pi * p) + (120.0 if p > 0.55 else 0.0)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.sin(math.pi * p) ** 1.2
        gulp.append(math.sin(phase) * env * 0.7)
    save_wav(AUDIO_DIR / "sfx_gulp.wav", gulp)

    # 4. Splash
    dur = 0.55
    n = int(dur * SAMPLE_RATE)
    splash = []
    prev = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 6.5) * (1.0 - math.exp(-t * 140.0))
        noise = rng.uniform(-1.0, 1.0)
        prev = prev + 0.18 * (noise - prev)
        bubble = math.sin(2.0 * math.pi * (420.0 + 260.0 * math.sin(t * 45.0)) * t) * 0.22
        splash.append((prev * 0.7 + bubble) * env * 0.7)
    save_wav(AUDIO_DIR / "sfx_splash.wav", splash)

    # 5. Boing (rubber gum bounce)
    dur = 0.42
    n = int(dur * SAMPLE_RATE)
    boing = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 210.0 + 180.0 * math.sin(2.0 * math.pi * 11.0 * t) * math.exp(-t * 4.5)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-t * 5.2) * (1.0 - math.exp(-t * 250.0))
        boing.append(math.sin(phase) * env * 0.65)
    save_wav(AUDIO_DIR / "sfx_boing.wav", boing)

    # 6. Tick (clock myth tension)
    dur = 0.09
    n = int(dur * SAMPLE_RATE)
    tick = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 65.0)
        tick.append(
            (math.sin(2.0 * math.pi * 980.0 * t) + 0.5 * math.sin(2.0 * math.pi * 1960.0 * t))
            * env
            * 0.5
        )
    save_wav(AUDIO_DIR / "sfx_tick.wav", tick)

    # 7. Explosion (playful confetti pop when 7 SAAL breaks!)
    dur = 0.65
    n = int(dur * SAMPLE_RATE)
    boom = []
    prev = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 6.0) * (1.0 - math.exp(-t * 300.0))
        sub = math.sin(2.0 * math.pi * (140.0 * math.exp(-t * 7.0) + 45.0) * t)
        noise = rng.uniform(-1.0, 1.0)
        prev = prev + 0.25 * (noise - prev)
        boom.append((sub * 0.65 + prev * 0.45) * env * 0.8)
    save_wav(AUDIO_DIR / "sfx_explosion.wav", boom)

    # 8. Ding (happy reveal chime)
    dur = 0.75
    n = int(dur * SAMPLE_RATE)
    ding = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 4.5) * (1.0 - math.exp(-t * 280.0))
        val = (
            math.sin(2.0 * math.pi * 880.0 * t) * 0.5
            + math.sin(2.0 * math.pi * 1318.51 * t) * 0.35
            + math.sin(2.0 * math.pi * 1760.0 * t) * 0.25
        )
        ding.append(val * env * 0.65)
    save_wav(AUDIO_DIR / "sfx_ding.wav", ding)

    # 9. Bubbles (continuous lively boiling stomach acid bubbling for 3.2s!)
    dur = 3.2
    n = int(dur * SAMPLE_RATE)
    bubbles = [0.0] * n
    for _ in range(34):
        start_s = rng.uniform(0.0, dur - 0.14)
        b_dur = rng.uniform(0.06, 0.13)
        f0 = rng.uniform(240.0, 560.0)
        f1 = f0 * rng.uniform(1.6, 2.4)
        i0 = int(start_s * SAMPLE_RATE)
        blen = min(int(b_dur * SAMPLE_RATE), n - i0)
        phase = 0.0
        amp = rng.uniform(0.28, 0.52)
        for i in range(blen):
            t = i / SAMPLE_RATE
            p = t / b_dur
            freq = f0 + (f1 - f0) * p
            phase += 2.0 * math.pi * freq / SAMPLE_RATE
            env = math.sin(math.pi * p) ** 1.3
            bubbles[i0 + i] += math.sin(phase) * env * amp
    save_wav(AUDIO_DIR / "sfx_bubbles.wav", bubbles)


def build_evenly_spaced_captions() -> list[dict]:
    captions: list[dict] = []
    for seg in SCENES:
        words = seg["words"]
        total_frames = seg["endFrame"] - seg["startFrame"] - 6
        # Weight slightly longer words so rhythm feels natural
        weights = [max(2.0, len(w) * 0.85) for w in words]
        w_sum = sum(weights)
        cursor = float(seg["startFrame"] + 2)
        for word, wt in zip(words, weights):
            span = max(4.0, (wt / w_sum) * total_frames)
            start_f = int(round(cursor))
            end_f = int(round(cursor + span))
            captions.append(
                {
                    "word": word,
                    "startFrame": start_f,
                    "endFrame": max(start_f + 3, end_f),
                    "sceneId": seg["id"],
                }
            )
            cursor += span
    return captions


async def generate_tts_edge() -> list[dict]:
    import edge_tts  # type: ignore

    captions: list[dict] = []
    for seg in SCENES:
        out_mp3 = AUDIO_DIR / f"voiceover_{seg['id']}.mp3"
        communicate = edge_tts.Communicate(
            text=seg["hindi"],
            voice=VOICE,
            rate=seg["rate"],
            pitch=seg["pitch"],
            volume=seg["volume"],
            boundary="WordBoundary",
        )
        boundaries: list[tuple[float, float]] = []
        audio_bytes = bytearray()

        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_bytes.extend(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                offset_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                boundaries.append((offset_s, offset_s + dur_s))

        if audio_bytes:
            out_mp3.write_bytes(bytes(audio_bytes))

        words = seg["words"]
        seg_start = seg["startFrame"]
        seg_end = seg["endFrame"]

        if len(boundaries) > 0:
            # Map neural word boundaries smoothly onto Hinglish display words
            max_dur_s = max(0.5, boundaries[-1][1])
            slot_s = (seg_end - seg_start - 4) / FPS
            scale = min(1.0, slot_s / max_dur_s)

            for idx, word in enumerate(words):
                b_idx = min(
                    len(boundaries) - 1,
                    int(round(idx * (len(boundaries) - 1) / max(1, len(words) - 1))),
                )
                s_s, e_s = boundaries[b_idx]
                start_f = seg_start + int(round(s_s * scale * FPS))
                end_f = seg_start + int(round(e_s * scale * FPS))
                captions.append(
                    {
                        "word": word,
                        "startFrame": min(seg_end - 4, start_f),
                        "endFrame": min(seg_end, max(start_f + 4, end_f)),
                        "sceneId": seg["id"],
                    }
                )
        else:
            # Fallback even spacing for this scene
            total_frames = seg_end - seg_start - 6
            step = total_frames / len(words)
            for idx, word in enumerate(words):
                start_f = seg_start + int(round(idx * step))
                end_f = seg_start + int(round((idx + 1) * step))
                captions.append(
                    {
                        "word": word,
                        "startFrame": start_f,
                        "endFrame": max(start_f + 4, end_f),
                        "sceneId": seg["id"],
                    }
                )

    return captions


def main() -> None:
    print("Generating funny cartoon BGM and SFX WAV files...")
    generate_bgm()
    generate_sfx()

    captions: list[dict]
    voiceover_scenes: list[str] = []
    try:
        print("Generating Hindi neural voiceover via edge-tts...")
        captions = asyncio.run(generate_tts_edge())
        voiceover_scenes = [
            seg["id"]
            for seg in SCENES
            if (AUDIO_DIR / f"voiceover_{seg['id']}.mp3").exists()
            and (AUDIO_DIR / f"voiceover_{seg['id']}.mp3").stat().st_size > 1000
        ]
        print(f"Hindi voiceover generated for {len(voiceover_scenes)}/{len(SCENES)} scenes!")
    except Exception as exc:
        print(f"edge-tts skipped or unavailable ({exc}); writing timed fallback captions.")
        captions = build_evenly_spaced_captions()

    manifest_path = ROOT / "src" / "data" / "audio_manifest.json"
    manifest_path.write_text(
        json.dumps({"voiceoverScenes": voiceover_scenes}, indent=2),
        encoding="utf-8",
    )
    CAPTIONS_PATH.write_text(json.dumps(captions, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {len(captions)} word captions to {CAPTIONS_PATH}")


if __name__ == "__main__":
    main()
