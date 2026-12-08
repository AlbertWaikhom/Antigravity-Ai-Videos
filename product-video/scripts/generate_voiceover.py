import asyncio
import json
import os
import re
import subprocess
from pathlib import Path
import edge_tts

# Ensure proxy CA certificate is trusted when SSL_CERT_FILE is configured
ssl_cert = os.environ.get("SSL_CERT_FILE")
if ssl_cert and os.path.exists(ssl_cert):
    edge_tts.network.SSL_CTX.load_verify_locations(cafile=ssl_cert)

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

VOICE = "en-US-AriaNeural"
RATE = "-2%"

SCENES = [
    {
        "id": "01-Hook",
        "file": "scene01.mp3",
        "title": "The Launch Disconnect",
        "text": (
            "Ever launched a product you truly believe in, only to watch customers scroll right past it online? "
            "Maybe your packaging feels unfinished, your website loads slowly on phones, or your ads just don't click with the right buyers. "
            "That disconnect costs great brands real momentum every single day. "
            "Meet Creative Vasishtha, a Bengaluru-based digital growth and brand studio built to turn scattered ideas into launch-ready experiences."
        ),
    },
    {
        "id": "02-Overview",
        "file": "scene02.mp3",
        "title": "Desktop & Mobile Ecosystem",
        "text": (
            "Whether you are launching a specialty coffee label like Kaveri Roast or scaling an established direct-to-consumer store, "
            "everything comes together in one unified workspace. "
            "From desktop brand systems and interactive storefronts to thumb-friendly mobile campaigns, Creative Vasishtha connects identity, "
            "web engineering, and performance marketing seamlessly. "
            "Every touchpoint looks cohesive, reads clearly on every screen, and guides curious visitors toward becoming loyal repeat customers."
        ),
    },
    {
        "id": "03-FeatureOne",
        "file": "scene03.mp3",
        "title": "Feature 1: Brand & Work Board",
        "text": (
            "Let's see how it works in practice. "
            "Open Creative Vasishtha's Work Board on desktop and click directly into Brand and Visuals. "
            "In seconds, you can inspect real packaging systems, A-plus marketplace layouts, and bespoke typography side by side. "
            "Watch how Kaveri Roast transforms from a plain kraft pouch into a crisp, shelf-ready identity with clean color hierarchy, "
            "high-contrast labels, and studio product photography built to convert."
        ),
    },
    {
        "id": "04-FeatureTwo",
        "file": "scene04.mp3",
        "title": "Feature 2: Mobile-First Storefront",
        "text": (
            "Next, switch to the mobile experience, where most modern buyers discover your brand first. "
            "Tap the storefront preview on your phone and scroll straight through the product card. "
            "Notice the fast, uncluttered layout, legible roast details and pricing, and a one-tap checkout button right under your thumb. "
            "No pinched zooming, no confusing menus, just a friction-free mobile store engineered for speed, trust, and higher conversion rates."
        ),
    },
    {
        "id": "05-FeatureThreeAndBenefits",
        "file": "scene05.mp3",
        "title": "Feature 3: Performance & Unified Growth",
        "text": (
            "Great design only wins when the right buyers actually see it. "
            "In Performance Campaigns, Creative Vasishtha pairs high-intent search ads, social reels, and clean S-E-O tracking into one measurable growth engine. "
            "Together, these three pillars, distinctive branding, responsive web builds, and data-backed ads, solve the fragmented agency problem for good. "
            "You get one senior team accountable for every click, from first impression to repeat purchase, backed by award-winning execution."
        ),
    },
    {
        "id": "06-Outro",
        "file": "scene06.mp3",
        "title": "Start Your Project",
        "text": (
            "Ready to give your brand the launch it truly deserves? "
            "Visit creativevasishtha.com to explore the full Work Board, or tap Book Consultation to schedule a strategy call with our Bengaluru studio. "
            "You can also reach our team directly on WhatsApp or by email anytime. "
            "Creative Vasishtha, let's build something unforgettable together."
        ),
    },
]


def count_words(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9'’-]+", text))


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def build_phrases(word_events: list[dict], max_words: int = 7) -> list[dict]:
    phrases = []
    buf = []
    for idx, ev in enumerate(word_events):
        buf.append(ev)
        next_ev = word_events[idx + 1] if idx + 1 < len(word_events) else None
        gap = (next_ev["start"] - ev["end"]) if next_ev else 1.0
        if len(buf) >= max_words or (gap >= 0.16 and len(buf) >= 3) or next_ev is None:
            phrases.append(
                {
                    "text": " ".join(w["text"] for w in buf),
                    "startSec": round(buf[0]["start"], 3),
                    "endSec": round(buf[-1]["end"] + 0.14, 3),
                }
            )
            buf = []
    return phrases


async def synth_scene(scene: dict) -> dict:
    out_path = AUDIO_DIR / scene["file"]
    communicate = edge_tts.Communicate(scene["text"], VOICE, rate=RATE, boundary="WordBoundary")
    word_events = []
    audio_chunks = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start = chunk["offset"] / 10_000_000
            dur = chunk["duration"] / 10_000_000
            word_events.append(
                {
                    "text": chunk["text"],
                    "start": start,
                    "end": start + dur,
                }
            )

    out_path.write_bytes(bytes(audio_chunks))
    duration_sec = ffprobe_duration(out_path)
    duration_frames = int(-(-(duration_sec + 0.8) * 30 // 1))  # Math.ceil((dur + 0.8) * 30)
    phrases = build_phrases(word_events)
    return {
        "id": scene["id"],
        "file": scene["file"],
        "title": scene["title"],
        "text": scene["text"],
        "words": count_words(scene["text"]),
        "audioDurationSec": round(duration_sec, 3),
        "durationInFrames": duration_frames,
        "phrases": phrases,
    }


async def main():
    total_words = sum(count_words(s["text"]) for s in SCENES)
    print(f"Total narration words: {total_words}")
    assert 380 <= total_words <= 420, f"Word count {total_words} outside 380-420!"

    results = []
    for scene in SCENES:
        res = await synth_scene(scene)
        print(
            f"{res['id']}: {res['words']} words, audio={res['audioDurationSec']}s, "
            f"sceneFrames={res['durationInFrames']} ({res['durationInFrames']/30:.2f}s), "
            f"phrases={len(res['phrases'])}"
        )
        results.append(res)

    fps = 30
    transition_frames = 15
    total_frames = sum(r["durationInFrames"] for r in results) - transition_frames * (len(results) - 1)
    print(f"Combined duration with {transition_frames}f transitions: {total_frames} frames ({total_frames/fps:.2f}s)")

    # Write src/captions.ts
    ts_lines = [
        "export interface CaptionPhrase {",
        "  text: string;",
        "  startSec: number;",
        "  endSec: number;",
        "}",
        "",
        "export interface SceneMeta {",
        "  id: string;",
        "  audioFile: string;",
        "  title: string;",
        "  audioDurationSec: number;",
        "  durationInFrames: number;",
        "  phrases: CaptionPhrase[];",
        "}",
        "",
        f"export const TRANSITION_DURATION_FRAMES = {transition_frames};",
        "",
        "export const SCENES_META: Record<string, SceneMeta> = "
        + json.dumps(
            {
                r["id"]: {
                    "id": r["id"],
                    "audioFile": f"audio/{r['file']}",
                    "title": r["title"],
                    "audioDurationSec": r["audioDurationSec"],
                    "durationInFrames": r["durationInFrames"],
                    "phrases": r["phrases"],
                }
                for r in results
            },
            indent=2,
        )
        + ";",
        "",
        f"export const TOTAL_DURATION_FRAMES = {total_frames};",
        "",
    ]
    (ROOT / "src" / "captions.ts").write_text("\n".join(ts_lines), encoding="utf-8")

    # Write SCRIPT.md
    md_lines = [
        "# Creative Vasishtha — Product Explainer Script",
        "",
        f"- **Voice:** `{VOICE}` (`rate={RATE}`)",
        f"- **Total Words:** {total_words}",
        f"- **Combined Runtime:** {total_frames / fps:.2f}s ({total_frames} frames @ 30 fps)",
        "",
    ]
    for r in results:
        md_lines.extend(
            [
                f"## {r['id']} — {r['title']}",
                f"- Audio: `public/audio/{r['file']}` ({r['audioDurationSec']}s, {r['durationInFrames']} frames)",
                f"- Words: {r['words']}",
                "",
                f"> {r['text']}",
                "",
            ]
        )
    (ROOT / "SCRIPT.md").write_text("\n".join(md_lines), encoding="utf-8")


if __name__ == "__main__":
    asyncio.run(main())
