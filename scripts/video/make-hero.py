#!/usr/bin/env python3
"""Build the 20 s hero demo from scripts/shots/scenes/agent.scene.

Run python3 scripts/video/make-hero.py [en|es] with ffmpeg (drawtext, libx264,
libvpx-vp9, libwebp) and Adwaita Sans installed. No model or live files needed.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FONT = "/usr/share/fonts/Adwaita/AdwaitaSans-Regular.ttf"
# Show the same pane before and after the batch rename. The other crops
# focus on the request, the approval dialog and the journal (8:3 throughout).
SCENES = [
    ("ask", "1152:432:64:39"),
    ("log", "1248:468:0:102"),
    ("ask", "1280:480:548:500"),
    ("timeline", "1632:612:64:840"),
    ("done", "1152:432:64:39"),
]
CAPTIONS = {
    "es": [
        "Cuatro fotos de Tromsø, una de cada día.",
        "«Pon la fecha al principio de cada nombre».",
        "Revisa el nombre que propone photo-helper.",
        "El diario guarda los cuatro cambios.",
        "Ahora las fotos se ordenan por fecha en el listado.",
    ],
    "en": [
        "Four photos from Tromsø, one from each day.",
        "“Put the date at the start of each filename.”",
        "Review the name photo-helper suggests.",
        "The journal records all four changes.",
        "The photos now appear in date order.",
    ],
}


def run(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def build(lang):
    target = ROOT / "public" / "video" / f"hero-{lang}"
    target.parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        frames = Path(tmp) / "%d.png"
        for i, ((scene, crop), text) in enumerate(zip(SCENES, CAPTIONS[lang], strict=True)):
            shot = ROOT / "public" / "shots" / "kitty" / lang / f"agent-{scene}.webp"
            # Keep the caption above the native video controls.
            filters = (
                f"crop={crop},scale=1344:504:flags=lanczos,pad=1440:810:48:160:0x07090a,"
                f"drawtext=fontfile={FONT}:text='{text}':fontsize=53:fontcolor=0xf1f5ef:"
                "x=(w-tw)/2:y=52"
            )
            run("-i", shot, "-vf", filters, "-frames:v", "1", Path(tmp) / f"{i}.png")
        run("-i", Path(tmp) / "0.png", "-quality", "90", f"{target}-poster.webp")
        # Each still lasts four seconds. Encode at a standard playback rate.
        inputs = ["-framerate", "1/4", "-i", frames, "-vf", "fps=24,format=yuv420p", "-an"]
        run(*inputs, "-c:v", "libx264", "-crf", "19", "-movflags", "+faststart", target.with_suffix(".mp4"))
        run(*inputs, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "26", "-cpu-used", "4", target.with_suffix(".webm"))


if __name__ == "__main__":
    for language in sys.argv[1:] or CAPTIONS:
        build(language)
