---
name: money-explainer-reels
description: Make short illustrated money and economics explainer videos in very simple Hinglish (inflation, compound interest, EMI, saving, UPI, GST, salary vs prices), 9:16, 16:9 or both, from idea to voiceover-timed MP4. Use whenever someone asks for a money or finance explainer video, reel, short or script, or invokes this skill; start the workflow at Stage 1 instead of describing the skill.
---

# Money explainer reels: idea -> script -> voiceover -> finished MP4

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

**When this skill is invoked, run it; never describe it.** Do not summarise what the skill does, list its features or explain its steps. Your first reply is always Stage 1 (Intake): ask the intake questions that the message has not already answered (with AskUserQuestion if available). If the user already gave the starting point, topic, format and length, skip straight to the next stage: 10 ideas (Stage 2), the script (Stage 3) or, if a voiceover is attached, building the video (Stage 4). Only explain the skill if the user explicitly asks what it does.

Short illustrated videos that make one money idea obvious with an everyday Indian object: a cutting chai whose price ticks up from 1980 to today, a coin jar that keeps growing with compound interest, a salary that stays flat while the kirana bill climbs, an EMI that eats a pay cheque, a ₹10 UPI payment. Audience: ordinary people, students, first-job earners, parents. One concept per video, explained so a 14-year-old or a chaiwala would get it.

**Formats:** 9:16 vertical (1080x1920, Reels/Shorts), 16:9 landscape (1920x1080, YouTube) or **both** from the same voiceover. 30 fps, exactly as long as the voiceover. The voice is never changed. Music and SFX sit at 50 % of the voice level (-6 dB).

## Language: very simple Hinglish (mandatory)
The narration and captions are Hinglish in Roman script, the way people talk at home, not textbook Hindi and not finance English.
- Everyday words first: mehngai, bachat, byaaj, kamaai, kharcha, udhaar, kist, daam, paisa. Use an English money word only if people really say it (EMI, salary, UPI, bank, loan, interest) or explain it once in the same line: "Inflation, yaani mehngai."
- 6-8 words per line, one idea per line. No sub-clauses, no "jo ki", no "atah".
- Round, sayable numbers: "lagbhag 20 guna", "das saal mein double", not "19.6x" or "7.18 %". Keep exact figures for the on-screen ledger or chart if useful.
- Speak to one person: "aap", "aapka", "socho". Ask, then answer: "Kyun? Kyunki..."
- No jargon stacks (CAGR, real return, nominal, basis points). If a concept needs one, explain it with the everyday object instead.
- Captions copy the spoken words exactly (Roman Hinglish). Devanagari only if the user asks.

## Money facts and safety (mandatory)
- **Every number is checked before it goes in a script.** Prefer official sources: RBI (Handbook of Statistics, DBIE), MOSPI / NSO CPI releases, Labour Bureau CPI-IW, Ministry of Finance / PIB, NPCI for UPI numbers, SEBI investor-education pages; then major newspapers. Cite each figure in the fact list.
- **Historical prices of one item** (chai in 1980, petrol in 1990, a movie ticket in 2000) are rarely in official data. Either cite a reliable source for that item, or say plainly it is an estimate ("lagbhag", "us zamaane mein aam taur pe") and, where possible, back it with official CPI growth over the same years ("mehngai ke hisaab se"). Never present a guessed price as a fact.
- **Worked examples show their assumptions on screen**: "Maan lo ₹1,000, 10 % saalana byaaj, 10 saal". Do the arithmetic in code (Python), not in your head, and put the computed values in the ledger/chart.
- **Education, not advice.** Never tell viewers to buy, sell or pick a specific stock, fund, coin, policy, bank or app; never promise or imply guaranteed returns; no "ameer ban jaoge" hype, no fear-mongering ("sab paisa doob jayega"). Lessons are general and true for everyone: "Jaldi shuru karo", "Byaaj pe byaaj milta hai", "Mehngai se tez badhne wali bachat chahiye". When a video touches investing, add one short spoken or on-screen line: "Ye sirf samjhaane ke liye hai, salaah nahi."
- No real brand logos, app screens or bank branding: show a generic phone payment screen, a generic passbook, a generic shop.
- Real public figures are not characters. Use everyday people (chaiwala, student, office worker, mummy, dadaji, kirana uncle).

## Visual direction
Warm, clean illustrated everyday India, not stock corporate cartoons.
- Settings: chai stall, kirana shop, sabzi mandi, petrol pump, bank counter, office desk, home kitchen table, school, bus stop. Layered foreground/background, soft daylight or evening glow.
- **Eras by palette:** older years (1970s-1990s) in faded warm sepia/Kodachrome; today in clean bright colours. A time jump gets a 6-frame flash or a wipe and an on-screen year.
- **Money graphics carry the explanation**: a price tag whose number ticks up, a coin jar that fills, bars that grow one by one, a "Pehle | Aaj" split screen, a notebook ledger written line by line, a phone payment tick. Every number on screen is big, round and readable at phone size; highlight one number in gold per beat.
- Captions: elegant serif in ivory with a soft shadow, 2-7 words per beat, one line (max two), in clean space away from faces and the key number; key numbers in gold. 9:16: keep the bottom ~300 px and right ~140 px clear of text (Reels/Shorts UI). 16:9: lower third, above the bottom ~120 px (YouTube bar).

## Characters (mandatory)
People must look like normal humans. Never use simplified puppet or stick characters. Draw everyone with the human rig `folk2d/human.py` (Appendix A): natural proportions, small natural eyes, real hands, modern and traditional clothes. Use `view="side"` when someone walks, sits, pays or hands something over; `view="front"` for talking to camera and reactions. Write `work/CAST.md` (2-4 recurring everyday characters is plenty), then render a character sheet (each person front + walking profile, with name) and get the user's OK before building shots. Crowds need at least 3 different looks.

## Stage 1: Intake
**Ask before doing anything else; never assume the format.** Use AskUserQuestion if available. Skip what the message already answers. If a voiceover is attached, ask only the format (if not stated) and the script text, then go to Stage 4. Otherwise ask:
1. **Starting point:** voiceover ready / script ready, need voiceover / need ideas and script.
2. **Topic** if not given (inflation, compound interest, EMI, saving, salary vs prices, UPI, tax basics...).
3. **Format** (always ask): 9:16, 16:9 or both.
4. **Length:** 30 s (~75 words), 45-60 s (~110-150 words) or longer. Narration is very simple Hinglish by default; English only if asked.
No call-to-action: never add a follow/subscribe line.

## Stage 2: 10 ideas
Exactly 10 numbered ideas, then ask for a number (or "more"). Each has:
- **Title** (5-8 words, curiosity-driven).
- **Hook line** in simple Hinglish: an everyday shock or question ("1980 mein chai kitne ki thi?").
- **The everyday object** that carries the idea (chai, petrol, a ticket, a coin jar, a salary slip).
- **Payoff** in one line (the number or picture the viewer remembers).
- **Why it animates well:** 2-3 visual moments.
- **Data:** the key figures, their source, and whether any value is an estimate.
Run the searches before offering ideas; drop any idea whose numbers you cannot support.

## Stage 3: Script
Hinglish runs about 2.4-2.6 words/s (30 s ~ 75 words, 60 s ~ 150). Formula:
1. **Hook:** the everyday surprise or question, no setup.
2. **The object:** one familiar thing and its "pehle" number.
3. **Numbers over time:** 2-3 steps, each a bigger jump (years and prices, or year 1 / 5 / 10 of a ledger).
4. **Kyun:** one simple reason or analogy ("Har saal daam thoda thoda badhta hai, aur woh thoda bhi badhta hai").
5. **Takeaway:** one line anyone can repeat. Last line of the script; nothing after it except, when investing is mentioned, the short "samjhaane ke liye" line.
Reply with the script in a copyable block (one line per thought), word count and length estimate, a one-paragraph visual plan, a **fact list with sources** (mark estimates), the computed numbers for any worked example, recording tips (one friendly steady voice, ElevenLabs Hindi ~1.0-1.1 speed, pause before every number, export without music) and: **"Upload the voiceover when it's ready and I'll make the full video."**

## Stage 4: Build the video
The rendering engine is self-contained in this skill (Appendices A-C); no other skill or kit is needed. Make `~/shorts/<slug>/{work,folk2d,out}`, copy the voiceover to `work/vo.mp3` and convert it with `ffmpeg -i work/vo.mp3 -ac 1 -ar 48000 work/vo.wav`. Write Appendix A to `folk2d/human.py`, Appendix B to `folk2d/money.py` and each file of Appendix C to its path (make `finish.sh` executable). Needs only Python with Pillow + numpy, ffmpeg, and the Lora font (falls back to DejaVu Serif). Order of work: `timing.py` -> `work/phrases.json` -> `cast.py` + `work/CAST.md` + character sheet -> `work/PLAN.md` -> `story.py` -> `sheet.py` contact sheet -> `render.py` (run it in the background; about 0.3 s per 1080p frame on 2 cores) -> `work/audio.json` + `audio.py` + `mix.py` -> `finish.sh <slug> <16x9|9x16>`.

Project notes:
1. Import with `from folk2d.human import look, draw_human, hpose, walk` and `from folk2d.money import *`. Never import or define a name `H` in `story.py` (it is the frame height).
2. Format: `folk2d/draw.py` defaults to 16:9 (`W, H = 1920, 1080`); for 9:16 set `W, H = 1080, 1920` (`sheet.py` adapts its thumbnails). For both formats make two project folders sharing `work/vo.wav`, `work/phrases.json` and `work/audio.json`, with framing written separately for each. Write positions relative to `W` and `H`.
3. `story.py` defines `N` (frames = round(voice seconds x 30)) and `frame(f)` returning a W x H RGB image: draw the scene on a `Canvas`, `grade()` it, then draw captions on a fresh canvas so the grade never touches them (see the note under `draw.py`). `c.cam = (cx, cy, zoom)` gives push-ins; `par=0` draws in screen space. Any particle or sparkle must skip shapes under 1 px (`if c.S(sz, par) * 1.6 < 1: continue`).
4. Pills / labels sized from `runs_image(...)` must pass the same `track` as `mtext` (2 * SS), or text overflows its box.
5. Timing: run `timing.py`; spoken numbers ("pandrah sau rupaye") are much longer than their digits, so if boundaries look wrong, read the silencedetect segments and write `work/phrases.json` by hand, one phrase per speech segment.
6. Captions: draw them yourself with `mtext`/`runs_image` (₹, arrows and ticks fall back to a symbol font) after any colour grade, in the format's safe zone.

Building blocks (`folk2d/money.py`): `mtext` (serif text, mixed colours via `runs=`, `reveal=` write-on), `rupees(v)` (Indian grouping ₹1,25,000), `count(f, f0, f1, v0, v1)` (ticking number), `price_tag`, `chai_glass`, `stall` + `stall_counter` (draw the chaiwala between them), `coin_jar(n)`, `bars(values, labels)`, `split(left="Pehle", right="Aaj")`, `ledger(rows)`, `phone(amount)`. Characters: `look(top="tshirt|shirt|kurta|kameez|blouse|coat", bottom="trousers|pyjama|salwar|saree|dhoti", head="none|topi|pagdi|dupatta", hairstyle="short|bun|long", face="mous|beard", specs=True, ...)`, posed with `hpose(f, seed, armL=(shoulder, elbow), hold="cup|notes|ledger|letter|bundle|stick|spice", seated=True, expr="smile|sad|stern|shock")`; `draw_human` returns hand and head positions for props, phones and glows. Add new props, garments and set pieces as functions rather than falling back to the puppet.

Shot plan: hook on the object and its first number -> establishing scene (who, where, which year) -> number steps with the ticking tag / growing bars / filling jar, one step per line -> the "kyun" beat with music dropped to the drone and a push-in -> the takeaway number pop on its word, hold about 1 s. Every number appears on screen 0-3 frames before it is spoken.

Sound: light, friendly bed (`audio.py`: tanpura drone plus a soft plucked pentatonic melody; put the "kyun" beat in `melody_off` so only the drone plays there). List every SFX in `work/audio.json` by frame; SFX on number ticks (click), coin drops (pop), payment tick (chime), reveals (sparkle). Music stops on the "kyun" beat and returns for the takeaway. Always mix with `mix.py`: music -6 dB vs voice, SFX at or below -6 dB with peaks capped at 0.7x the voice peak.

## Approval images and look check
Send two images before the long render, each with one plain line saying what it is: (1) the **character sheet** (who is in the video, wait for OK), (2) the **contact sheet** (one still per shot in a grid, to catch problems before render time is spent). Check: people look like normal humans, faces uncropped, every number correct and matching the fact list, ₹ symbols render, captions match the spoken words and sit in the safe zone, no brand logos or app screens, each format composed for its own frame.

## Deliver
`finish.sh`, then look at the QA sheet (no frozen spans, no black frames). Deliver `<slug>_9x16.mp4` / `<slug>_16x9.mp4` with a few lines on each shot, the fact list with sources (estimates marked), and an offer of tweaks or the next idea. Keep the project folder so edits are a re-render, not a rebuild.

## Appendix A: human rig (write to `folk2d/human.py`)
```python
"""folk2d.human - natural-proportion illustrated people (about 7.5 heads tall), front and side (profile) views.
Feet at (x, y); head top about 470 units above at scale 1. Thin warm outlines, cel shading, small natural eyes, real hands.
draw_human(c, x, y, s, look(...), hpose(f, seed, ...), view="front"|"side", flip=False, par=1.0) -> dict of joint positions (handL, handR, head).
Import as: from folk2d.human import look, draw_human, hpose, walk   (never import a name H: it clashes with the frame height H)."""
import math
from .draw import *

LINE = (58, 36, 28)
def look(**k):
    """a person's look. top: kurta|shirt|tshirt|coat|kameez|blouse ; bottom: pyjama|trousers|salwar|dhoti|saree ; head: none|pagdi|topi|dupatta ;
    face: none|mous|beard ; hairstyle: short|bun|long|bald (bun/long for women without a dupatta)"""
    d = dict(skin=(200, 146, 104), hair=(30, 22, 20), hairstyle="short", face="none", facec=None, head="none", headc=(60, 70, 110),
             top="kurta", topc=(236, 228, 210), vest=None, bottom="pyjama", bottomc=(240, 236, 226), shoes=(70, 44, 30), specs=False,
             build=1.0, height=1.0, female=False, drape=None)
    d.update(k); d["facec"] = d["facec"] or d["hair"]; return d

POSE = dict(lean=0.0, bob=0.0, head=0.0, armL=(6, 8), armR=(6, 8), legL=(0, 0), legR=(0, 0), expr="neutral", blink=False, mouth=0.0, gaze=0.0, hold=None, holdL=None, seated=False)
def hpose(f=0, seed=0, **k):
    """pose with breathing / head sway / blink; keyword overrides win"""
    t = f * 0.11 + seed * 2.3
    d = dict(POSE); d.update(bob=math.sin(t) * 1.6, head=math.sin(t * 0.7 + 1) * 1.5, blink=((f + seed * 37) % 97) in (0, 1, 2)); d.update(k); return d
def walk(f, speed=0.3, amp=1.0, ph=0.0):
    """side-view walk cycle: returns legL, legR, armL, armR, bob"""
    a = f * speed + ph
    def leg(p): return (24 * amp * math.sin(p), 38 * amp * max(0.0, math.sin(p + 1.6)))
    return dict(legL=leg(a), legR=leg(a + math.pi), armL=(-20 * amp * math.sin(a), 18), armR=(20 * amp * math.sin(a), 18), bob=2.5 * abs(math.cos(a)))

def hprop(c, kind, h, d, s, par=1.0):
    """things a hand can hold: notes, ledger, stick, bundle, spice, cup, letter"""
    hx, hy = h
    if kind == "notes":
        for i, a in enumerate((-0.35, 0.0, 0.35)):
            ca, sa = math.cos(a), math.sin(a)
            def R(px, py): return (hx + (px * ca - py * sa) * s * 0.62, hy - 12 * s + (px * sa + py * ca) * s * 0.62)
            c.poly([R(-20, -46), R(20, -46), R(20, 6), R(-20, 6)], (196, 210, 170) if i != 1 else (214, 200, 160), LINE, 1.6 * s, par)
    elif kind == "ledger":
        c.poly([(hx - 19 * s, hy - 25 * s), (hx + 19 * s, hy - 25 * s), (hx + 19 * s, hy + 21 * s), (hx - 19 * s, hy + 21 * s)], (150, 40, 40), LINE, 2.4 * s, par)
        c.line([(hx - 14 * s, hy - 19 * s), (hx - 14 * s, hy + 16 * s)], (230, 190, 120), 2 * s, par)
    elif kind == "letter":
        c.poly([(hx - 16 * s, hy - 22 * s), (hx + 16 * s, hy - 22 * s), (hx + 16 * s, hy + 2 * s), (hx - 16 * s, hy + 2 * s)], (244, 236, 214), LINE, 2 * s, par)
    elif kind == "stick": c.line([(hx, hy + 150 * s), (hx, hy - 20 * s)], (110, 72, 48), 6 * s, par)
    elif kind == "bundle":
        c.line([h, (hx, hy + 16 * s)], (120, 90, 60), 3 * s, par); c.ell(hx, hy + 40 * s, 28 * s, 24 * s, (176, 120, 80), LINE, 2.4 * s, par)
    elif kind == "spice":
        c.glow(hx, hy - 12 * s, 45 * s, (230, 80, 40), 0.7, par); c.ell(hx, hy - 8 * s, 15 * s, 9 * s, (196, 44, 30), LINE, 2 * s, par)
    elif kind == "cup":
        c.poly([(hx - 9 * s, hy - 18 * s), (hx + 9 * s, hy - 18 * s), (hx + 7 * s, hy), (hx - 7 * s, hy)], (200, 120, 80), LINE, 2 * s, par)

def _limb(c, pts, radii, col, par, w):
    """smooth limb: whole outline first, then whole fill, so joints show no seams"""
    for k in range(len(pts) - 1): c.cap(pts[k], pts[k + 1], radii[k] + w, radii[k + 1] + w, LINE, None, 0, par)
    for k in range(len(pts) - 1): c.cap(pts[k], pts[k + 1], radii[k], radii[k + 1], col, None, 0, par)

def draw_human(c, x, y, s, L, p=None, view="front", flip=False, par=1.0):
    p = dict(POSE, **(p or {})); b = L["build"]; hgt = L["height"]; side = view == "side"
    fx = -1 if flip else 1; lean = math.radians(p["lean"])
    sk, skd = L["skin"], shade(L["skin"], 0.84); w = 2.6 * s
    def Wd(px, py):                                   # local -> world (lean around the hips, bob)
        py = py * hgt; dx, dy = px, py + 250 * hgt
        rx, ry = dx * math.cos(lean) - dy * math.sin(lean), dx * math.sin(lean) + dy * math.cos(lean)
        return (x + fx * rx * s, y + (ry - 250 * hgt + p["bob"]) * s)
    def P(pts, col, ol=LINE, ww=None, fn=None): c.poly([(fn or Wd)(*q) for q in pts], col, ol, ww if ww is not None else w, par)
    def E(cx, cy, rx, ry, col, ol=LINE, fn=None, n=20):
        P([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)], col, ol, fn=fn)
    out = {}
    def D(v): return (fx * (v[0] * math.cos(lean) - v[1] * math.sin(lean)), v[0] * math.sin(lean) + v[1] * math.cos(lean))
    tc, bc = L["topc"], L["bottomc"]; longtop = L["top"] in ("kurta", "kameez", "coat")
    hem = {"kurta": -150, "kameez": -135, "coat": -190, "shirt": -238, "tshirt": -240, "blouse": -318}[L["top"]]
    shortsleeve = L["top"] in ("tshirt", "blouse"); saree = L["bottom"] == "saree"

    # ---------------- legs ----------------
    def leg(sd, ang, far):
        a, k = ang
        if p["seated"]: a, k = 88, 88
        hip = Wd(sd * 17 * b if not side else 0, -250)
        if side:
            d1 = (math.sin(math.radians(a)), math.cos(math.radians(a))); d2 = (math.sin(math.radians(a - k)), math.cos(math.radians(a - k)))
        else:
            d1 = (sd * math.sin(math.radians(a * 0.25)), math.cos(math.radians(a * 0.25))); d2 = d1
        d1, d2 = D(d1), D(d2)
        L1, L2 = 120 * s * hgt, 112 * s * hgt
        if not side and k: L1 *= 1 - k / 400
        knee = (hip[0] + d1[0] * L1, hip[1] + d1[1] * L1); ank = (knee[0] + d2[0] * L2, knee[1] + d2[1] * L2)
        lc = bc if L["bottom"] not in ("dhoti", "saree") else sk
        if far: lc = shade(lc, 0.86)
        rr = {"salwar": (20, 18, 10), "pyjama": (19, 16, 11), "trousers": (17, 14, 11), "dhoti": (16, 12, 9), "saree": (14, 11, 8)}[L["bottom"]]
        _limb(c, [hip, knee, ank], [r * s * b for r in rr], lc, par, w)
        if L["bottom"] == "dhoti": c.cap(hip, (lerp(hip[0], knee[0], 1.5), lerp(hip[1], knee[1], 1.5)), 20 * s * b, 15 * s * b, shade(bc, 0.86 if far else 1), LINE, w, par)
        sc = shade(L["shoes"], 0.85 if far else 1)
        if side:
            toe = (ank[0] + fx * 30 * s, ank[1] + 4 * s)
            c.cap((ank[0] - fx * 6 * s, ank[1] + 2 * s), toe, 9 * s, 6 * s, sc, LINE, w, par)
        else:
            c.ell(ank[0] + sd * fx * 4 * s, ank[1] + 5 * s, 13 * s, 7 * s, sc, LINE, w, par)
        if p["seated"] and longtop and not far: c.cap(hip, (lerp(hip[0], knee[0], 0.92), lerp(hip[1], knee[1], 0.92)), 24 * s * b, 21 * s * b, tc, LINE, w, par)
        return ank
    if side:
        leg(1, p["legL"], True); leg(1, p["legR"], False)
    else:
        leg(-1, p["legL"], False); leg(1, p["legR"], False)

    # ---------------- arms (far arm behind the body in side view) ----------------
    sleeve = tc
    def arm(sd, ang, far, hold):
        a, e = ang
        sh = Wd(0 if side else sd * 43 * b, -380)
        if side:
            d1 = (math.sin(math.radians(a)), math.cos(math.radians(a))); d2 = (math.sin(math.radians(a + e)), math.cos(math.radians(a + e)))
        else:
            d1 = (sd * math.sin(math.radians(a)), math.cos(math.radians(a))); d2 = (sd * math.sin(math.radians(a + e)), math.cos(math.radians(a + e)))
        d1, d2 = D(d1), D(d2)
        el = (sh[0] + d1[0] * 80 * s * hgt, sh[1] + d1[1] * 80 * s * hgt); wr = (el[0] + d2[0] * 72 * s * hgt, el[1] + d2[1] * 72 * s * hgt)
        col = shade(sk if shortsleeve else sleeve, 0.84 if far else 1)
        _limb(c, [sh, el, wr], [(11.5 if shortsleeve else 12.5) * s * b, (9.5 if shortsleeve else 10.5) * s * b, 8.5 * s * b], col, par, w)
        if shortsleeve: c.cap(sh, (lerp(sh[0], el[0], 0.5), lerp(sh[1], el[1], 0.5)), 14.5 * s * b, 13 * s * b, shade(sleeve, 0.84 if far else 1), LINE, w, par)
        hc = (wr[0] + d2[0] * 9 * s, wr[1] + d2[1] * 9 * s)
        c.ell(hc[0], hc[1], 8.5 * s, 10 * s, shade(sk, 0.86 if far else 1), LINE, w, par)
        c.cap(hc, (hc[0] - fx * (6 if side else -sd * 6) * s, hc[1] - 7 * s), 3.5 * s, 3 * s, shade(sk, 0.86 if far else 1), LINE, w * 0.8, par)   # thumb
        if hold: hprop(c, hold, hc, d2, s, par)
        return hc
    if side: out["handL"] = arm(1, p["armL"], True, p["holdL"])

    # ---------------- torso and garments ----------------
    if side:
        if L["top"] in ("kurta", "kameez", "coat") and not p["seated"]:
            P([(-22 * b, -300), (24 * b, -300), (30 * b + 6, hem), (-30 * b - 4, hem)], shade(tc, 0.97))
        P([(-20 * b, -390), (12 * b, -392), (24 * b, -350), (22 * b, -300), (24 * b, -246 if not longtop else -300), (-24 * b, -246 if not longtop else -300), (-22 * b, -330), (-24 * b, -372)], tc)
        P([(-20 * b, -390), (-8 * b, -390), (-10 * b, -300), (-24 * b, -300), (-22 * b, -330), (-24 * b, -372)], shade(tc, 0.86), None, 0)
        if L["vest"]: P([(-16 * b, -388), (10 * b, -388), (22 * b, -350), (20 * b, -262), (-20 * b, -262), (-20 * b, -330)], L["vest"])
        if saree:
            sw = 6 * math.sin(math.radians(p["legR"][0]))
            P([(-24 * b, -300), (24 * b, -300), (34 * b + sw, -6), (-30 * b + sw, -6)], bc)
            c.line([Wd(4, -290), Wd(10 + sw, -10)], shade(bc, 0.78), 2 * s, par)
            P([(-24 * b, -392), (-6, -394), (-14, -240), (-34 * b, -232)], shade(bc, 0.9))
    else:
        P([(-46 * b, -384), (46 * b, -384), (40 * b, -330), (35 * b, -296), (40 * b, -250), (-40 * b, -250), (-35 * b, -296), (-40 * b, -330)], tc)
        if longtop and not p["seated"]: P([(-38 * b, -262), (38 * b, -262), (50 * b, hem), (8, hem), (0, hem + 8), (-8, hem), (-50 * b, hem)], tc)
        P([(16 * b, -384), (46 * b, -384), (40 * b, -330), (35 * b, -296), (40 * b, -250), (50 * b * longtop + 40 * (not longtop), hem if longtop else -250), (24 * b, hem if longtop else -250), (20 * b, -300)], shade(tc, 0.88), None, 0)
        if saree:
            P([(-40 * b, -300), (40 * b, -300), (52 * b, -6), (-52 * b, -6)], bc)
            for q in (-6, 4, 14): c.line([Wd(q, -280), Wd(q * 1.4, -12)], shade(bc, 0.78), 2 * s, par)
            P([(-46 * b, -386), (-20, -392), (38 * b, -300), (42 * b, -228), (22 * b, -228), (-30 * b, -330)], shade(bc, 0.9))
            c.line([Wd(-52 * b, -40), Wd(52 * b, -40)], shade(bc, 0.6), 3 * s, par)
        if L["top"] in ("kurta", "kameez"): c.line([Wd(0, -390), Wd(0, -340)], shade(tc, 0.7), 2.2 * s, par); c.dots([Wd(0, -375), Wd(0, -358)], 2.4 * s, shade(tc, 0.6), par)
        if L["top"] == "coat":
            c.line([Wd(0, -392), Wd(0, hem)], shade(tc, 0.6), 2.4 * s, par)
            c.dots([Wd(4, -370 + 26 * i) for i in range(6)], 3 * s, (200, 170, 100), par)
        if L["vest"]:
            for sd in (-1, 1): P([(sd * 44 * b, -384), (sd * 12, -384), (sd * 4, -300), (sd * 6, -248), (sd * 40 * b, -248), (sd * 36 * b, -296), (sd * 40 * b, -330)], L["vest"])
            c.dots([Wd(-8, -360 + 22 * i) for i in range(4)], 2.6 * s, shade(L["vest"], 1.5), par)
    if L["drape"]:                                                                    # shawl / dupatta falling over one shoulder
        if side: P([(-24 * b, -392), (0, -394), (-6, -260), (-28 * b, -250)], L["drape"])
        else: P([(-48 * b, -388), (-20, -392), (30 * b, -300), (34 * b, -230), (16 * b, -230), (-30 * b, -320), (-50 * b, -300)], L["drape"])
    # neck
    P([(-9, -412), (9, -412), (9, -388), (-9, -388)] if not side else [(-6, -412), (10, -412), (12, -388), (-8, -388)], skd)

    # ---------------- head ----------------
    hcx, hcy = (3, -436) if side else (0, -436)
    tilt = math.radians(p["head"] + p["lean"] * 0.4)
    hx0, hy0 = Wd(hcx, hcy)
    def Hd(px, py):
        dx, dy = px - hcx, py - hcy
        rx, ry = dx * math.cos(tilt) - dy * math.sin(tilt), dx * math.sin(tilt) + dy * math.cos(tilt)
        return (hx0 + fx * rx * s * hgt * 1.1, hy0 + ry * s * hgt * 1.1)
    hc_ = L["headc"]; hd = L["head"]
    if hd == "dupatta":                                                               # cloth behind the head + falls to the shoulders
        if side: P([(-30, -470), (12, -476), (24, -452), (6, -410), (-10, -380), (-34, -330), (-40, -400)], hc_, fn=Hd)
        else:
            P([(-34, -440), (-30, -470), (0, -480), (30, -470), (34, -440), (44, -390), (54, -330), (40, -320), (28, -400), (-28, -400), (-40, -320), (-54, -330), (-44, -390)], hc_, fn=Hd)
    hs = L["hairstyle"]
    if hd in ("none", "topi") and hs == "bun":
        E(-24 if side else 0, -458 if side else -474, 13, 11, L["hair"], fn=Hd)
    if hd in ("none", "topi") and hs == "long":
        if side: P([(-26, -450), (-30, -400), (-26, -360), (-12, -372), (-12, -430)], L["hair"], fn=Hd)
        else: P([(-29, -446), (-36, -380), (-30, -356), (-20, -380), (-22, -430), (22, -430), (20, -380), (30, -356), (36, -380), (29, -446)], L["hair"], fn=Hd)
    if side:
        face = [(-26, -448), (-22, -462), (-10, -471), (8, -471), (21, -463), (27, -450), (28, -440), (34, -432), (28, -427), (28, -421), (31, -418), (27, -414), (27, -410), (22, -405), (10, -404), (-2, -410), (-12, -412), (-24, -426)]
        P(face, sk, fn=Hd)
        P([(-26, -448), (-24, -426), (-12, -412), (-4, -414), (-14, -430), (-18, -448)], skd, None, 0, fn=Hd)
        E(-7, -437, 4, 6.5, skd, shade(sk, 0.7), fn=Hd, n=12)                       # ear
    else:
        pts = []
        for i in range(28):
            t = 2 * math.pi * i / 28; st = math.sin(t)
            pts.append((27 * math.cos(t) * (1 - 0.2 * max(0, st)), -438 + 33 * st))
        for sd in (-1, 1): E(sd * 27, -437, 4.5, 7.5, skd, fn=Hd, n=12)               # ears
        P(pts, sk, fn=Hd)
        P([(14, -460), (25, -440), (22, -420), (12, -408), (16, -430)], skd, None, 0, fn=Hd)    # cheek shade
    # hair
    if hd in ("none", "topi") and hs != "bald":
        if side: P([(-27, -446), (-24, -464), (-10, -474), (10, -474), (22, -464), (16, -462), (6, -464), (-8, -458), (-14, -446), (-18, -430), (-26, -430)], L["hair"], fn=Hd)
        else: P([(-28, -440), (-27, -460), (-14, -472), (0, -475), (14, -472), (27, -460), (28, -440), (22, -452), (8, -458), (-12, -456), (-22, -450)], L["hair"], fn=Hd)
    # eyes / brows / nose / mouth
    ex = p["expr"]; op = 0.0 if p["blink"] else {"smile": 0.75, "sad": 0.8, "stern": 0.7, "shock": 1.35}.get(ex, 1.0)
    eyes = [(15, -441)] if side else [(-10.5, -440), (10.5, -440)]
    for exx, eyy in eyes:
        if op < 0.1: c.line([Hd(exx - 5, eyy), Hd(exx + 5, eyy + 0.5)], LINE, 2.2 * s, par)
        else:
            ww_ = 4.2 if side else 5.6
            P([(exx - ww_, eyy), (exx, eyy - 3.6 * op), (exx + ww_, eyy - 0.4), (exx, eyy + 2.6 * op)], (250, 246, 236), LINE, 1.6 * s, fn=Hd)
            gx = exx + (1.6 if side else p["gaze"] * 1.8)
            E(gx, eyy - 0.3, 2.5, 2.6 * min(1, op), (52, 32, 24), None, fn=Hd, n=10)
            c.line([Hd(exx - ww_, eyy - 0.4), Hd(exx, eyy - 3.8 * op - 0.4), Hd(exx + ww_, eyy - 0.6)], LINE, 2.2 * s, par)
        bt = {"stern": 2.5, "sad": -2.5, "shock": -1.5}.get(ex, 0)
        sd = 1 if exx > 0 or side else -1
        c.line([Hd(exx - 6 * sd, eyy - 8 - (bt if sd < 0 else -bt) * 0.0 + (bt * 0.5 if sd > 0 else -bt * 0.5) * 0), Hd(exx + 6 * sd, eyy - 9 + bt * 0.6)], L["hair"] if L["hair"][0] < 200 else (150, 140, 130), 2.8 * s, par)
    if not side:
        c.line([Hd(-1.5, -436), Hd(-3, -426), Hd(1, -424)], shade(sk, 0.66), 2 * s, par)
        c.dots([Hd(-3.5, -425), Hd(3.5, -425)], 1.2 * s, shade(sk, 0.55), par)
    my = -416; mx = 22 if side else 0
    if ex == "smile": c.arc(*Hd(mx - (3 if side else 0), my - 3), 6 * s, 3.5 * s, 20, 160, (150, 60, 56), 2.4 * s, par)
    elif ex == "sad": c.arc(*Hd(mx, my + 2), 5 * s, 2.5 * s, 200, 340, (150, 60, 56), 2.4 * s, par)
    elif p["mouth"] > 0.05 or ex == "shock": E(mx, my, 4, 1.5 + 4 * max(p["mouth"], 0.5 if ex == "shock" else 0), (110, 44, 44), LINE, fn=Hd, n=12)
    else: c.line([Hd(mx - (3 if side else 6), my), Hd(mx + (3 if side else 6), my + 0.5)], (150, 70, 60), 2.2 * s, par)
    fc = L["facec"]
    if L["face"] in ("mous", "beard"):
        if side: P([(16, -421), (28, -421), (26, -417), (18, -417)], fc, None, fn=Hd)
        else: P([(-11, -419), (-2, -423), (2, -423), (11, -419), (7, -417), (0, -419), (-7, -417)], fc, None, fn=Hd)
    if L["face"] == "beard":
        if side: P([(-6, -416), (8, -414), (24, -413), (26, -408), (20, -398), (6, -396), (-6, -404)], fc, fn=Hd)
        else: P([(-25, -432), (-20, -414), (-10, -400), (0, -396), (10, -400), (20, -414), (25, -432), (18, -420), (8, -414), (0, -413), (-8, -414), (-18, -420)], fc, fn=Hd)
    if L["specs"]:
        if side: c.arc(*Hd(15, -441), 7 * s, 6 * s, 0, 360, (70, 50, 40), 1.8 * s, par); c.line([Hd(8, -442), Hd(-4, -442)], (70, 50, 40), 1.8 * s, par)
        else:
            for sd in (-1, 1): c.arc(*Hd(sd * 10.5, -440), 8 * s, 7 * s, 0, 360, (70, 50, 40), 1.8 * s, par)
            c.line([Hd(-2.5, -441), Hd(2.5, -441)], (70, 50, 40), 1.8 * s, par)
    # headwear
    if hd == "pagdi":
        if side:
            P([(-30, -448), (-32, -470), (-18, -486), (6, -490), (24, -480), (30, -460), (24, -452), (4, -458), (-20, -452)], hc_, fn=Hd)
            for k in range(3): c.arc(*Hd(-2 + k * 8, -470 + k * 2), 22 * s, 12 * s, 200, 330, shade(hc_, 0.75), 2.2 * s, par)
        else:
            P([(-31, -446), (-34, -468), (-22, -486), (0, -492), (22, -486), (34, -468), (31, -446), (16, -454), (0, -450), (-16, -454)], hc_, fn=Hd)
            for k in (-1, 0, 1): c.line([Hd(-30 + k * 6, -452 - k * 4), Hd(22 + k * 6, -486 + k * 4)], shade(hc_, 0.74), 2.2 * s, par)
            P([(0, -490), (-6, -470), (0, -456), (6, -470)], shade(hc_, 0.9), fn=Hd)
    elif hd == "topi":
        if side: P([(-24, -462), (24, -464), (20, -484), (-20, -480)], hc_, fn=Hd)
        else: P([(-25, -458), (25, -458), (21, -482), (-21, -478)], hc_, fn=Hd)
        c.line([Hd(-18, -476), Hd(18, -478)], shade(hc_, 0.78), 1.8 * s, par)
    elif hd == "dupatta":
        if side: P([(-28, -452), (-22, -472), (0, -480), (20, -472), (24, -458), (10, -464), (-12, -462), (-22, -446)], hc_, fn=Hd)
        else: P([(-30, -432), (-29, -462), (-14, -478), (0, -481), (14, -478), (29, -462), (30, -432), (24, -452), (12, -464), (-12, -464), (-24, -452)], hc_, fn=Hd)
    out["head"] = Wd(hcx, hcy)

    # ---------------- near arms ----------------
    if side: out["handR"] = arm(1, p["armR"], False, p["hold"])
    else:
        out["handL"] = arm(-1, p["armL"], False, p["holdL"]); out["handR"] = arm(1, p["armR"], False, p["hold"])
    return out
```

## Appendix B: money graphics (write to `folk2d/money.py`)
```python
"""folk2d.money - graphics for money / economics explainers: ₹-safe serif text, price tag, cutting-chai glass,
coin jar, growing bars, before/after split, ledger page, phone with a UPI screen.
Import as: from folk2d.money import *   (all functions take the Canvas first; f = frame number for animation)."""
import math, os, glob
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from .draw import *

INKM = (46, 30, 24); GOLDM = (236, 186, 84); IVORYM = (250, 242, 222); GREENM = (60, 150, 100); REDM = (200, 60, 50)
def _find(names):
    for n in names:
        for p in glob.glob(f"/usr/share/fonts/**/{n}", recursive=True) + glob.glob(os.path.expanduser(f"~/.fonts/{n}")):
            return p
    return None
SERIF = os.environ.get("MONEY_FONT") or _find(["Lora-Variable.ttf", "Lora-SemiBold.ttf", "DejaVuSerif-Bold.ttf", "FreeSerifBold.ttf"])
SYMF = _find(["DejaVuSerif-Bold.ttf", "DejaVuSans-Bold.ttf", "FreeSerifBold.ttf", "NotoSans-Bold.ttf"])
_FC = {}
def mfont(size, sym=False):
    k = (int(size), sym)
    if k not in _FC:
        p = SYMF if sym else SERIF
        f = ImageFont.truetype(p, int(size)) if p else ImageFont.load_default()
        if not sym and p and "Variable" in p:
            try: f.set_variation_by_name("SemiBold")
            except Exception: pass
        _FC[k] = f
    return _FC[k]

SYMCH = set("₹→←↑↓↗↘✓✗×÷−")                                  # characters most text serifs lack: drawn with the symbol font
def runs_image(runs, size, track=0.0, stroke=0, strokefill=(20, 12, 10)):
    """[(text, rgb), ...] -> RGBA image; draws ₹, arrows and ticks with a symbol font (most serif fonts lack them)"""
    chars = [(ch, col) for txt, col in runs for ch in txt]
    fonts = [mfont(size * 0.92, True) if ch in SYMCH else mfont(size) for ch, _ in chars]
    widths = [f.getlength(ch) + track for (ch, _), f in zip(chars, fonts)]
    im = Image.new("RGBA", (max(1, int(sum(widths) + 2 * stroke + 8)), int(size * 1.6 + 2 * stroke)), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x = stroke + 4; base = size * 1.15 + stroke
    for (ch, col), f, wd in zip(chars, fonts, widths):
        d.text((x, base), ch, font=f, fill=tuple(col[:3]) + (255,), anchor="ls", stroke_width=int(stroke), stroke_fill=tuple(strokefill[:3]) + (255,)); x += wd
    bb = im.getbbox(); return im.crop(bb) if bb else im

def paste_clip(c, im, ox, oy):
    x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(c.img.width, ox + im.width), min(c.img.height, oy + im.height)
    if x1 > x0 and y1 > y0: c.img.alpha_composite(im.crop((x0 - ox, y0 - oy, x1 - ox, y1 - oy)), (x0, y0))

def mtext(c, s, x, y, size, col=GOLDM, ol=INKM, olw=5, scale=1.0, alpha=1.0, par=0.0, reveal=1.0, track=2, shadow=True, runs=None):
    """designed serif text (world par=1 or screen par=0). runs=[(text,rgb),...] for mixed colours. reveal writes it on."""
    if scale <= 0.01 or alpha <= 0.01 or reveal <= 0: return
    zs = c.S(1.0, par) / SS
    im = runs_image(runs or [(s, col)], size * SS * zs, track * SS * zs, int(olw * SS * zs) if ol else 0, ol or (0, 0, 0))
    fw = im.width
    if reveal < 1: im = im.crop((0, 0, max(1, int(im.width * reveal)), im.height))
    if scale != 1: fw = int(fw * scale); im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.LANCZOS)
    if alpha < 1: im.putalpha(im.getchannel("A").point(lambda v: int(v * alpha)))
    px, py = c.T(x, y, par); ox, oy = int(px - fw / 2), int(py - im.height / 2)
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.putalpha(im.getchannel("A").point(lambda v: int(v * 0.5)))
        paste_clip(c, sh.filter(ImageFilter.GaussianBlur(5 * SS)), ox + 3 * SS, oy + 5 * SS)
    paste_clip(c, im, ox, oy)

def rupees(v, dec=0):
    """Indian grouping: 125000 -> ₹1,25,000 ; dec=2 keeps paise"""
    neg = v < 0; v = abs(v); whole = int(v); frac = f"{v - whole:.{dec}f}"[1:] if dec else ""
    s = str(whole)
    if len(s) > 3:
        head, tail = s[:-3], s[-3:]; parts = []
        while len(head) > 2: parts.insert(0, head[-2:]); head = head[:-2]
        if head: parts.insert(0, head)
        s = ",".join(parts) + "," + tail
    return ("-" if neg else "") + "₹" + s + frac

def count(f, f0, f1, v0, v1, ease=ease_out):
    """number that ticks from v0 to v1 between frames f0..f1"""
    return lerp(v0, v1, ease(prog(f, f0, f1)))

def price_tag(c, x, y, s, label, f=0, f0=None, col=(250, 236, 196), txt=INKM, par=1.0, swing=True):
    """hanging paper price tag with a string; pops in at f0"""
    k = back(prog(f, f0, f0 + 10)) if f0 is not None else 1.0
    if k <= 0.01: return
    s = s * k; r = math.radians(4 * math.sin(f * 0.12)) if swing else 0
    def R(px, py): return (x + (px * math.cos(r) - py * math.sin(r)) * s, y + (px * math.sin(r) + py * math.cos(r)) * s)
    c.line([(x, y - 60 * s), R(0, 0)], (120, 90, 60), 3 * s, par)
    c.poly([R(-30, 0), R(30, 0), R(90, 40), R(90, 120), R(-90, 120), R(-90, 40)], col, INKM, 4 * s, par)
    c.ell(*R(0, 22), 7 * s, 7 * s, (214, 200, 170), INKM, 3 * s, par)
    tx, ty = R(0, 80); mtext(c, label, tx, ty, 46 * s, txt, None, 0, par=par, shadow=False)

def chai_glass(c, x, y, s=1.0, f=0, par=1.0, steam=True, level=0.8):
    """cutting-chai glass on a saucer-less counter: ribbed glass, milky tea, rising steam"""
    c.poly([(x - 34 * s, y - 120 * s), (x + 34 * s, y - 120 * s), (x + 26 * s, y), (x - 26 * s, y)], (236, 240, 240), INKM, 3 * s, par)
    ty = y - 120 * s * level
    c.poly([(x - 34 * s + 8 * s * (1 - level), ty), (x + 34 * s - 8 * s * (1 - level), ty), (x + 26 * s, y - 4 * s), (x - 26 * s, y - 4 * s)], (196, 140, 86), None, 0, par)
    for k in range(-2, 3): c.line([(x + k * 12 * s, y - 116 * s), (x + k * 9 * s, y - 4 * s)], (210, 216, 216), 2 * s, par)
    if steam:
        for i in range(3):
            ph = f * 0.08 + i * 2.1; yy = y - 140 * s - (f * 1.2 + i * 30) % 90 * s
            pts = [(x + (i - 1) * 14 * s + 8 * s * math.sin(ph + t * 0.25), yy - t * 6 * s) for t in range(10)]
            c.line(pts, (255, 255, 255, 110), 4 * s, par)

def coin_jar(c, x, y, s, n, nmax=40, f=0, par=1.0, label=None):
    """glass jar that fills with n coins (n can be fractional / animated)"""
    c.rrect(x - 90 * s, y - 230 * s, x + 90 * s, y, 26 * s, (220, 236, 240), INKM, 4 * s, par)
    c.rrect(x - 70 * s, y - 262 * s, x + 70 * s, y - 228 * s, 8 * s, (150, 110, 70), INKM, 4 * s, par)
    k = int(min(n, nmax))
    for i in range(k):
        row, col = divmod(i, 5); cx = x - 60 * s + col * 30 * s + (15 * s if row % 2 else 0); cy = y - 18 * s - row * 16 * s
        if cx > x + 70 * s: cx -= 30 * s
        c.ell(cx, cy, 15 * s, 7 * s, (236, 186, 84), INKM, 2.5 * s, par)
    c.poly([(x - 80 * s, y - 220 * s), (x - 64 * s, y - 220 * s), (x - 70 * s, y - 20 * s), (x - 82 * s, y - 30 * s)], (255, 255, 255, 90), None, 0, par)
    if label: mtext(c, label, x, y + 40 * s, 40 * s, INKM, None, 0, par=par, shadow=False)

def bars(c, x0, base, w, hmax, values, labels, f, f0, step=12, cols=None, par=0.0, fmt=None, vmax=None, lab_col=INKM):
    """bars that grow one after another from f0, value label pops on top of each"""
    vmax = vmax or max(values); n = len(values); gap = w / n
    for i, v in enumerate(values):
        t = ease_out(prog(f, f0 + i * step, f0 + i * step + 14))
        if t <= 0: continue
        bx = x0 + gap * (i + 0.5); h = hmax * v / vmax * t; col = (cols or [GREENM])[i % len(cols or [GREENM])]
        c.rrect(bx - gap * 0.32, base - h, bx + gap * 0.32, base, 8, col, INKM, 4, par)
        mtext(c, labels[i], bx, base + 34, 30, lab_col, None, 0, par=par, shadow=False)
        if t > 0.9: mtext(c, fmt(v) if fmt else str(v), bx, base - h - 32, 34, INKM, None, 0, par=par, scale=back(prog(f, f0 + i * step + 12, f0 + i * step + 20)), shadow=False)

def split(c, f, f0=0, x=None, col=GOLDM, left="", right="", par=0.0, y=90):
    """vertical before/after divider that wipes down from f0, with headings"""
    x = W / 2 if x is None else x; t = ease_out(prog(f, f0, f0 + 12))
    c.rrect(x - 5, 0, x + 5, H * t, 3, col, INKM, 3, par)
    if left: mtext(c, left, x / 2, y, 64, IVORYM, INKM, 5, par=par, scale=back(prog(f, f0 + 4, f0 + 14)))
    if right: mtext(c, right, x + (W - x) / 2, y, 64, IVORYM, INKM, 5, par=par, scale=back(prog(f, f0 + 8, f0 + 18)))

def ledger(c, x, y, s, rows, f, f0, step=10, par=1.0, title=None):
    """open bahi-khata / notebook page; rows = [(left text, right text), ...] written one by one from f0"""
    c.rrect(x - 260 * s, y - 330 * s, x + 260 * s, y + 30 * s, 10 * s, (246, 236, 210), INKM, 4 * s, par)
    c.line([(x, y - 330 * s), (x, y + 30 * s)], (200, 170, 130), 3 * s, par)
    c.line([(x - 240 * s, y - 280 * s), (x + 240 * s, y - 280 * s)], REDM, 2 * s, par)
    if title: mtext(c, title, x, y - 300 * s, 34 * s, REDM, None, 0, par=par, shadow=False)
    for i, (a, b) in enumerate(rows):
        t = prog(f, f0 + i * step, f0 + i * step + 8)
        if t <= 0: continue
        yy = y - 250 * s + i * 52 * s
        c.line([(x - 240 * s, yy + 20 * s), (x + 240 * s, yy + 20 * s)], (210, 200, 180), 1.5 * s, par)
        mtext(c, a, x - 130 * s, yy, 32 * s, INKM, None, 0, par=par, reveal=t, shadow=False)
        mtext(c, b, x + 130 * s, yy, 32 * s, (30, 110, 70), None, 0, par=par, reveal=t, shadow=False)

def phone(c, x, y, s, f, amount="₹10", note="Paid", par=1.0, f0=0):
    """hand-held phone showing a simple payment-done screen (generic, no app branding)"""
    c.rrect(x - 70 * s, y - 140 * s, x + 70 * s, y + 140 * s, 18 * s, (40, 40, 48), INKM, 4 * s, par)
    c.rrect(x - 60 * s, y - 124 * s, x + 60 * s, y + 124 * s, 10 * s, (240, 246, 250), None, 0, par)
    k = back(prog(f, f0, f0 + 10))
    if k > 0.01:
        c.ell(x, y - 40 * s, 34 * s * k, 34 * s * k, GREENM, INKM, 3 * s, par)
        c.line([(x - 14 * s * k, y - 40 * s), (x - 3 * s * k, y - 28 * s), (x + 16 * s * k, y - 54 * s)], (255, 255, 255), 6 * s, par)
        mtext(c, amount, x, y + 20 * s, 36 * s, INKM, None, 0, par=par, scale=k, shadow=False)
        mtext(c, note, x, y + 60 * s, 24 * s, (90, 100, 110), None, 0, par=par, scale=k, shadow=False)

def stall(c, x, y, s=1.0, par=1.0, cloth=(200, 90, 60), sign=None):
    """roadside chai stall, BACK layer: tin roof, poles, sign board on top, kettle on a stove. Draw the chaiwala next, then stall_counter()."""
    for px in (-200, 200): c.line([(x + px * s, y - 150 * s), (x + px * s, y - 420 * s)], (110, 80, 60), 8 * s, par)
    c.rrect(x - 200 * s, y - 380 * s, x + 200 * s, y - 150 * s, 4 * s, (110, 80, 62), INKM, 3 * s, par)          # dark back wall
    c.poly([(x - 250 * s, y - 420 * s), (x + 250 * s, y - 420 * s), (x + 280 * s, y - 380 * s), (x - 280 * s, y - 380 * s)], (150, 160, 170), INKM, 4 * s, par)
    c.rrect(x - 240 * s, y - 380 * s, x + 240 * s, y - 360 * s, 3 * s, cloth, INKM, 3 * s, par)
    if sign:
        c.line([(x - 80 * s, y - 420 * s), (x - 80 * s, y - 450 * s)], (110, 80, 60), 4 * s, par); c.line([(x + 80 * s, y - 420 * s), (x + 80 * s, y - 450 * s)], (110, 80, 60), 4 * s, par)
        c.rrect(x - 130 * s, y - 506 * s, x + 130 * s, y - 446 * s, 6 * s, (250, 236, 196), INKM, 3 * s, par)
        mtext(c, sign, x, y - 476 * s, 34 * s, INKM, None, 0, par=par, shadow=False)

def stall_counter(c, x, y, s=1.0, par=1.0):
    """roadside chai stall, FRONT layer: wooden counter with the stove and kettle on it (hides the chaiwala's legs)"""
    c.rrect(x - 220 * s, y - 150 * s, x + 220 * s, y, 6 * s, (150, 100, 60), INKM, 4 * s, par)
    for k in range(5): c.line([(x - 200 * s + k * 100 * s, y - 140 * s), (x - 200 * s + k * 100 * s, y - 10 * s)], (120, 80, 50), 3 * s, par)
    c.rrect(x + 80 * s, y - 190 * s, x + 170 * s, y - 150 * s, 6 * s, (60, 60, 64), INKM, 3 * s, par)
    c.ell(x + 125 * s, y - 214 * s, 40 * s, 30 * s, (176, 180, 186), INKM, 3 * s, par); c.line([(x + 165 * s, y - 220 * s), (x + 195 * s, y - 240 * s)], (150, 150, 156), 6 * s, par)
```

## Appendix C: engine files (write each to its path in the project)

### `folk2d/draw.py`
```python
"""folk2d.draw - lean supersampled 2D canvas (Pillow) with a simple camera.
World coords are in output pixels (W x H). par=1 follows the camera (zoom/pan), par=0 is fixed screen space,
values in between give parallax. Everything is drawn at SS x resolution and downsampled for anti-aliasing."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1920, 1080          # 16:9. For 9:16 set W, H = 1080, 1920
SS = 2                     # supersampling factor
FPS = 30

def lerp(a, b, t): return a + (b - a) * t
def clamp(v, a=0.0, b=1.0): return max(a, min(b, v))
def prog(f, f0, f1):
    if f1 <= f0: return 1.0 if f >= f0 else 0.0
    return clamp((f - f0) / (f1 - f0))
def ease_out(t): t = clamp(t); return 1 - (1 - t) ** 3
def ease_in(t): t = clamp(t); return t ** 3
def ease_io(t): t = clamp(t); return 3 * t * t - 2 * t * t * t
def back(t, k=1.70158):
    t = clamp(t)
    if t <= 0: return 0.0
    t -= 1; return t * t * ((k + 1) * t + k) + 1
def shade(col, k):
    out = tuple(int(clamp(v * k, 0, 255)) for v in col[:3])
    return out + tuple(col[3:])
def mix(a, b, t): return tuple(int(lerp(x, y, t)) for x, y in zip(a, b))

class Canvas:
    def __init__(self, bg=(0, 0, 0), cam=None):
        self.img = Image.new("RGBA", (W * SS, H * SS), tuple(bg[:3]) + (255,))
        self.d = ImageDraw.Draw(self.img, "RGBA")
        self.cam = cam or (W / 2, H / 2, 1.0)        # camera centre (world) and zoom

    # ---- transforms ----
    def _z(self, par): return 1 + (self.cam[2] - 1) * par
    def T(self, x, y, par=1.0):
        cx, cy, _ = self.cam; z = self._z(par)
        ox = W / 2 + (cx - W / 2) * par; oy = H / 2 + (cy - H / 2) * par
        return ((W / 2 + (x - ox) * z) * SS, (H / 2 + (y - oy) * z) * SS)
    def S(self, v, par=1.0): return v * self._z(par) * SS
    def _pts(self, pts, par): return [self.T(p[0], p[1], par) for p in pts]
    def _c(self, col): return None if col is None else (tuple(col) if len(col) == 4 else tuple(col) + (255,))

    # ---- primitives ----
    def poly(self, pts, fill, ol=None, w=0, par=1.0):
        P = self._pts(pts, par)
        if len(P) < 3: return
        if fill is not None: self.d.polygon(P, fill=self._c(fill))
        if ol is not None and w and w > 0:
            lw = max(1, int(round(self.S(w, par))))
            self.d.line(P + [P[0]], fill=self._c(ol), width=lw, joint="curve")
    def line(self, pts, col, w, par=1.0):
        P = self._pts(pts, par)
        if len(P) < 2: return
        lw = max(1, int(round(self.S(w, par))))
        self.d.line(P, fill=self._c(col), width=lw, joint="curve")
        r = lw / 2
        if lw > 3:
            for q in (P[0], P[-1]): self.d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=self._c(col))
    def ell(self, cx, cy, rx, ry, fill, ol=None, w=0, par=1.0):
        x, y = self.T(cx, cy, par); a, b = self.S(rx, par), self.S(ry, par)
        if ol is not None and w and w > 0:
            e = self.S(w, par)
            self.d.ellipse([x - a - e / 2, y - b - e / 2, x + a + e / 2, y + b + e / 2], fill=self._c(ol))
        if fill is not None and a > 0.3 and b > 0.3: self.d.ellipse([x - a, y - b, x + a, y + b], fill=self._c(fill))
    def _capshape(self, p1, p2, r1, r2, col):
        (x1, y1), (x2, y2) = p1, p2
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy)
        for (x, y, r) in ((x1, y1, r1), (x2, y2, r2)):
            if r > 0.3: self.d.ellipse([x - r, y - r, x + r, y + r], fill=col)
        if L < 1e-6: return
        nx, ny = -dy / L, dx / L
        self.d.polygon([(x1 + nx * r1, y1 + ny * r1), (x2 + nx * r2, y2 + ny * r2), (x2 - nx * r2, y2 - ny * r2), (x1 - nx * r1, y1 - ny * r1)], fill=col)
    def cap(self, p1, p2, r1, r2, fill, ol=None, w=0, par=1.0):
        A, B = self.T(*p1, par), self.T(*p2, par); a, b = self.S(r1, par), self.S(r2, par)
        if ol is not None and w and w > 0:
            e = self.S(w, par) / 2; self._capshape(A, B, a + e, b + e, self._c(ol))
        if fill is not None: self._capshape(A, B, a, b, self._c(fill))
    def rrect(self, x0, y0, x1, y1, r, fill, ol=None, w=0, par=1.0):
        A, B = self.T(x0, y0, par), self.T(x1, y1, par)
        if B[0] - A[0] < 1 or B[1] - A[1] < 1: return
        rr = min(self.S(r, par), (B[0] - A[0]) / 2, (B[1] - A[1]) / 2)
        lw = max(1, int(round(self.S(w, par)))) if (ol is not None and w) else 0
        self.d.rounded_rectangle([A[0], A[1], B[0], B[1]], radius=rr, fill=self._c(fill) if fill is not None else None,
                                 outline=self._c(ol) if lw else None, width=lw)
    def arc(self, cx, cy, rx, ry, a0, a1, col, w, par=1.0):
        x, y = self.T(cx, cy, par); a, b = self.S(rx, par), self.S(ry, par)
        if a < 0.5 or b < 0.5: return
        self.d.arc([x - a, y - b, x + a, y + b], a0, a1, fill=self._c(col), width=max(1, int(round(self.S(w, par)))))
    def dots(self, pts, r, col, par=1.0):
        rr = self.S(r, par)
        for p in pts:
            x, y = self.T(p[0], p[1], par); self.d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=self._c(col))
    def glow(self, x, y, r, col, alpha=0.6, par=1.0):
        R = int(self.S(r, par))
        if R < 2 or alpha <= 0: return
        k = 4; n = max(4, R // k)
        yy, xx = np.mgrid[-n:n, -n:n]; d = np.sqrt(xx ** 2 + yy ** 2) / n
        a = np.clip(1 - d, 0, 1) ** 2 * 255 * alpha
        g = np.zeros((2 * n, 2 * n, 4), np.uint8); g[..., :3] = col[:3]; g[..., 3] = a.astype(np.uint8)
        im = Image.fromarray(g, "RGBA").resize((2 * R, 2 * R), Image.BILINEAR)
        px, py = self.T(x, y, par); self.paste(im, int(px - R), int(py - R))
    def paste(self, im, ox, oy):
        x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(self.img.width, ox + im.width), min(self.img.height, oy + im.height)
        if x1 > x0 and y1 > y0: self.img.alpha_composite(im.crop((x0 - ox, y0 - oy, x1 - ox, y1 - oy)), (x0, y0))
    def fill(self, col, alpha=1.0):
        ov = Image.new("RGBA", self.img.size, tuple(col[:3]) + (int(255 * alpha),)); self.img.alpha_composite(ov)
    def vgrad(self, top, bottom, y0=0, y1=None, par=0.0):
        """vertical gradient band in screen space (rows y0..y1 in output px)"""
        y1 = H if y1 is None else y1
        a, b = int(y0 * SS), int(y1 * SS)
        if b <= a: return
        t = np.linspace(0, 1, b - a)[:, None]
        col = (np.array(top[:3])[None, :] * (1 - t) + np.array(bottom[:3])[None, :] * t).astype(np.uint8)
        band = np.repeat(col[:, None, :], self.img.width, axis=1)
        self.img.paste(Image.fromarray(band, "RGB"), (0, a))
    def final(self):
        return self.img.convert("RGB").resize((W, H), Image.LANCZOS)

def grade(im, warm=0.0, sat=1.0, sepia=0.0, vign=0.25, bright=1.0):
    """colour grade on the final RGB frame: sepia for old eras, vignette"""
    a = np.asarray(im).astype(np.float32)
    if sepia > 0:
        g = a @ np.array([[0.393, 0.349, 0.272], [0.769, 0.686, 0.534], [0.189, 0.168, 0.131]], np.float32)
        a = a * (1 - sepia) + np.clip(g, 0, 255) * sepia
    if sat != 1.0:
        l = a.mean(axis=2, keepdims=True); a = l + (a - l) * sat
    if warm: a[..., 0] *= 1 + warm; a[..., 2] *= 1 - warm
    a *= bright
    if vign > 0:
        a *= (1 - vign * _vmask(a.shape[0], a.shape[1]))[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

_VM = {}
def _vmask(h, w):
    if (h, w) not in _VM:
        yy, xx = np.mgrid[0:h, 0:w]
        d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
        _VM[(h, w)] = (np.clip(d - 0.55, 0, 1) ** 1.5).astype(np.float32)
    return _VM[(h, w)]
```
Captions after the grade: `im = grade(c.final()); c2 = Canvas(); c2.img = im.convert("RGBA").resize((W * SS, H * SS), Image.BILINEAR); c2.d = ImageDraw.Draw(c2.img, "RGBA")`, draw the caption with `mtext(..., par=0, runs=...)`, return `c2.final()`.

### `render.py`
```python
"""render all frames of story.frame() straight into an H.264 video (no audio) using all CPU cores"""
import subprocess, sys, os
from multiprocessing import Pool
from folk2d.draw import W, H
import story
def job(f): return story.frame(f).tobytes()
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "work/video_noaudio.mp4"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    with Pool(os.cpu_count()) as pool:
        for i, b in enumerate(pool.imap(job, range(story.N), chunksize=4)):
            p.stdin.write(b)
            if i % 100 == 0: print(i, flush=True)
    p.stdin.close(); p.wait(); print("done", out)
```
Run as `nohup python3 render.py > work/render.log 2>&1 &` and poll the log.

### `sheet.py` (contact sheet: `python3 sheet.py f1 f2 ...`, one frame per shot)
```python
import sys
from PIL import Image, ImageDraw
from folk2d.draw import W, H
from story import frame
fs = [int(a) for a in sys.argv[1:]]
tw = 480 if W > H else 270; th = tw * H // W; cols = 4 if W > H else 6; rows = (len(fs) + cols - 1) // cols
sh = Image.new("RGB", (cols * tw, rows * (th + 24)), (20, 20, 20)); d = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = frame(f).resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
    sh.paste(im, (x, y)); d.text((x + 6, y + th + 4), f"f{f}", fill=(255, 255, 255))
sh.save("work/contact_sheet.png")
```

### `timing.py`
```python
"""speech segments of work/vo.wav via silencedetect -> prints them and writes work/segments.json.
Then write work/phrases.json by hand: [{"line": k, "t0": s, "t1": e, "text": "caption words"}, ...], one entry per segment."""
import subprocess, re, json
out = subprocess.run(["ffmpeg", "-i", "work/vo.wav", "-af", "silencedetect=noise=-35dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "work/vo.wav"], capture_output=True, text=True).stdout)
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
segs = []; cur = 0.0
for s, e in zip(st, en + [dur] * (len(st) - len(en))):
    if s - cur > 0.05: segs.append((round(cur, 2), round(s, 2)))
    cur = e
if dur - cur > 0.1: segs.append((round(cur, 2), round(dur, 2)))
for i, (a, b) in enumerate(segs): print(f"{i:2d}  {a:6.2f} - {b:6.2f}  ({b - a:.2f}s)")
print(f"duration {dur:.3f}s = {round(dur * 30)} frames"); json.dump(segs, open("work/segments.json", "w"))
```

### `audio.py` (reads `work/audio.json`)
```python
"""generic light music bed + SFX from work/audio.json -> work/music.wav, work/sfx.wav (48 kHz mono).
audio.json: {"frames": N, "melody_off": [[t0, t1], ...] seconds (drone only, e.g. the "kyun" beat),
             "sfx": [[frame, "pop"|"coin"|"chime"|"sparkle"|"click"], [frame0, "ticks", frame1], ...]}"""
import numpy as np, wave, json
SR = 48000; cfg = json.load(open("work/audio.json")); DUR = cfg["frames"] / 30
n = int(DUR * SR); t = np.arange(n) / SR; rng = np.random.default_rng(7)
def write(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
def add(buf, start, sig):
    i = int(start * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < len(buf): buf[i:j] += sig[: j - i]
def tanpura(f0, L=3.2):
    tt = np.arange(int(L * SR)) / SR; s = np.zeros_like(tt)
    for h in range(1, 14): s += (1 / h) * np.sin(2 * np.pi * f0 * h * tt * (1 + 0.0007 * h) + rng.uniform(0, 6)) * np.exp(-tt * (1.1 + 0.12 * h))
    return s * (1 - np.exp(-tt * 200))
def pluck(f, L=1.0):
    tt = np.arange(int(L * SR)) / SR
    return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 9)) * np.exp(-tt * 4.5) * (1 - np.exp(-tt * 400))
music = np.zeros(n); mel = np.zeros(n)
cyc = [110.0, 146.83, 146.83, 73.42]; ts = 0.0; k = 0                     # tanpura Pa Sa Sa Sa(low) in D
while ts < DUR: add(music, ts, 0.22 * tanpura(cyc[k % 4])); ts += 0.62; k += 1
pent = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]; pat = [0, 2, 3, 2, 4, 3, 2, None, 1, 3, 4, 5, 4, 3, 2, None]
off = cfg.get("melody_off", []); ts = 0.4; i = 0
while ts < DUR:
    p = pat[i % len(pat)]
    if p is not None and not any(a - 0.2 < ts < b for a, b in off): add(mel, ts, 0.16 * pluck(pent[p]))
    ts += 60 / 96 / 2; i += 1
e = np.ones(n)
for a, b in off:
    e[(t > a) & (t < b)] = 0
    for c0, c1, up in ((a - 0.4, a, False), (b, b + 0.4, True)):
        m = (t >= c0) & (t <= c1); r = (t[m] - c0) / (c1 - c0); e[m] = np.minimum(e[m], r if up else 1 - r)
music = (music + mel * e) * np.clip((DUR - t) / 1.2, 0, 1) * np.clip(t / 0.3, 0, 1)
write("work/music.wav", music / np.abs(music).max() * 0.8)
def pop(f=520):
    tt = np.arange(int(0.18 * SR)) / SR; fr = f * (1 + 1.5 * np.exp(-tt * 40)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 28)
def click():
    tt = np.arange(int(0.03 * SR)) / SR; return (rng.uniform(-1, 1, len(tt)) * 0.5 + np.sin(2 * np.pi * 2400 * tt)) * np.exp(-tt * 260)
def coin():
    tt = np.arange(int(0.6 * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * (9 + f / 900)) for f, a in ((2637, 1), (3520, .6), (4699, .4), (5920, .25))) / 2
def chime():
    tt = np.arange(int(1.6 * SR)) / SR; s = np.zeros_like(tt)
    for d, f in ((0, 587.33), (0.09, 739.99), (0.18, 880.0), (0.27, 1174.66)):
        m = tt >= d; u = tt[m] - d; s[m] += np.sin(2 * np.pi * f * u) * np.exp(-u * 3.2) * (1 - np.exp(-u * 300))
    return s / 3
def sparkle():
    tt = np.arange(int(0.9 * SR)) / SR; s = np.zeros_like(tt)
    for k in range(9):
        d = k * 0.06 + rng.uniform(0, 0.02); f = rng.uniform(3000, 6500); m = tt >= d; u = tt[m] - d
        s[m] += np.sin(2 * np.pi * f * u) * np.exp(-u * 14) * (0.9 ** k)
    return s / 3
sfx = np.zeros(n)
for ev in cfg.get("sfx", []):
    fr, kind = ev[0], ev[1]
    if kind == "pop": add(sfx, fr / 30, 0.5 * pop(480 + (fr % 7) * 30))
    elif kind == "coin": add(sfx, fr / 30, 0.55 * coin())
    elif kind == "chime": add(sfx, fr / 30, 0.45 * chime())
    elif kind == "sparkle": add(sfx, fr / 30, 0.5 * sparkle())
    elif kind == "click": add(sfx, fr / 30, 0.25 * click())
    elif kind == "ticks":
        for q in range(fr, ev[2], 3): add(sfx, q / 30, 0.18 * click())
write("work/sfx.wav", sfx / max(1e-9, np.abs(sfx).max()) * 0.9)
print("music + sfx written")
```
Example `work/audio.json`:
```json
{"frames": 1076, "melody_off": [[24.7, 30.3]],
 "sfx": [[8,"pop"],[56,"pop"],[145,"pop"],[238,"pop"],[293,"pop"],[354,"pop"],[426,"pop"],[504,"pop"],[593,"pop"],[662,"pop"],[853,"pop"],[910,"pop"],[946,"pop"],
         [174,"coin"],[194,"coin"],[950,"coin"],[748,"pop"],[768,"pop"],[786,"pop"],[800,"pop"],
         [356,"sparkle"],[595,"sparkle"],[952,"sparkle"],[910,"chime"],[430,"ticks",500]]}
```

### `mix.py`
```python
"""mix voice + music + sfx: music RMS = voice RMS - 6 dB; sfx RMS <= music, sfx peaks <= 0.7 x voice peak; voice untouched."""
import numpy as np, wave, subprocess
SR = 48000
def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32767; return x
v = rd("work/vo.wav"); m = rd("work/music.wav"); s = rd("work/sfx.wav")
n = max(len(v), len(m)); pad = lambda x: np.pad(x, (0, n - len(x)))
v, m, s = pad(v), pad(m), pad(s)
def rms_active(x, thr=0.02):
    fr = x[: len(x) // 480 * 480].reshape(-1, 480); r = np.sqrt((fr ** 2).mean(1)); return np.sqrt((r[r > thr] ** 2).mean())
vr = rms_active(v); vp = np.abs(v).max()
m *= (vr * 0.5) / np.sqrt((m ** 2).mean())
sr = rms_active(s, 0.01); s *= min((vr * 0.5) / sr, 0.7 * vp / np.abs(s).max())
mixd = v + m + s
pk = np.abs(mixd).max()
if pk > 0.98: mixd *= 0.98 / pk          # whole mix scaled together only if it would clip
print(f"voice rms {20*np.log10(vr):.1f} dBFS, music rms {20*np.log10(np.sqrt((m**2).mean())):.1f}, sfx peak/voice peak {np.abs(s).max()/vp:.2f}, gain {min(1,0.98/pk):.2f}")
w = wave.open("work/mix.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mixd, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
```

### `finish.sh` (`./finish.sh <slug> <16x9|9x16>`)
```bash
#!/bin/bash
# mux video + mix, then QA: freeze/black detection and a 4x4 QA sheet
set -e
SLUG=${1:-video}; FMT=${2:-16x9}
ffmpeg -v error -y -i work/video_noaudio.mp4 -i work/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/${SLUG}_${FMT}.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out/${SLUG}_${FMT}.mp4
echo "--- freeze spans (>1.5s):"; ffmpeg -i out/${SLUG}_${FMT}.mp4 -vf freezedetect=n=0.0005:d=1.5 -map 0:v -f null - 2>&1 | grep -E "freeze_(start|duration)" || echo none
echo "--- black frames:"; ffmpeg -i out/${SLUG}_${FMT}.mp4 -vf blackdetect=d=0.1 -map 0:v -f null - 2>&1 | grep black_start || echo none
ffmpeg -v error -y -i out/${SLUG}_${FMT}.mp4 -vf "fps=16/$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/${SLUG}_${FMT}.mp4 | cut -d. -f1),scale=480:-1,tile=4x4" -frames:v 1 work/qa_sheet.png
```

## Pro-Grade Execution & Quality Standards
- **Voiceover & Silence Removal**: Use the `voiceover-master` skill (Cartesia `sonic-3` or `edge-tts` fallback) with automatic silence removal (`silenceremove`) and broadcast loudness (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Audio-Visual Sync**: Always match scene timings and visual cuts to the exact voiceover duration (`silenceremove` + `loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Devanagari Typography**: On Android/Termux, use `NotoSansDevanagari` with FFmpeg `ass`/`libass` (HarfBuzz-ng) so conjuncts render accurately without boxes.
- **Visual Polish**: Use soft, unclipped shadows, clean die-cut outlines, and smooth organic camera motion (no harsh jitter).
- **Security**: Never hardcode or commit API keys; always load from environment variables.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
