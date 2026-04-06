# Signal "Reel Flood" — 30s Social Ad Video

## Overview

A 30-second social ad for Signal (signal-ai.io) built with Remotion. Designed for Instagram Reels, TikTok, and YouTube Shorts. The video sells Signal's core concept — finding what makes reels win or lose — without showing product UI.

**Format:** 1080x1920 (9:16 vertical), 30fps, 900 total frames  
**Codec:** H.264, CRF 18  
**Style:** Fast-paced product demo, confident and direct  
**Narrative arc:** Problem → Product → Proof → CTA  
**URL:** signal-ai.io  
**CTA:** "Try Signal free"

---

## Scene Breakdown

### Beat 1: The Flood (Frames 0–150, 0:00–0:05)

**Purpose:** Establish the problem — overwhelming chaos of content with no way to predict what works.

**Visuals:**
- 13 reel thumbnail JPGs arranged in a 3-4 column grid, slightly rotated (random +/-5deg per tile)
- Each thumbnail sways gently using `noise2D()` from `@remotion/noise` for organic drift
- 3 real reel video clips play simultaneously in the background at 30% opacity, creating flickers of life
- Grid slowly zooms in (scale 1.0 to 1.15 over 150 frames) building claustrophobic energy
- Slight desaturation filter on everything (`filter: saturate(0.7)`)
- All thumbnails have subtle rounded corners (8px) and drop shadows

**Audio:**
- VO (Roman, ElevenLabs): "Millions of reels. No way to know what works."
- Music: low ambient electronic hum building tension
- No SFX

**Key code patterns:**
- `noise2D('tile-x', i * 0.1, frame * 0.005)` for tile drift
- `interpolate(frame, [0, 150], [1.0, 1.15], { extrapolateRight: 'clamp' })` for zoom
- All tiles rendered with `<Img>` from `remotion` (not native `<img>`)
- Videos rendered with `<Video>` from `@remotion/media`

---

### Beat 2: The Freeze + Signal Scan (Frames 150–360, 0:05–0:12)

**Purpose:** Dramatic turning point. Signal appears and cuts through the noise.

**Visuals:**
- Frame 150: everything freezes instantly (noise drift stops, zoom stops)
- Frames 150–155: 0.15s silence gap — no motion, no sound
- Frames 155–200: Signal's wave logo SVG path draws itself left-to-right across the screen using `evolvePath()` from `@remotion/paths`. The wave spans the full width, positioned at vertical center.
- Wave uses the brand gradient: `linearGradient` from #8b5cf6 (purple) through #d946ef (magenta) and #f97316 (orange) to #3b82f6 (blue)
- As the wave passes horizontally, thumbnails behind it blur and fade out (each thumbnail checks its position against wave progress)
- Frames 200–260: the chaos fully dissolves. One "winning_twins" image scales up from its grid position to center screen using `spring({ damping: 15, stiffness: 100 })`
- Soft glow pulse behind the centered image (radial gradient, animated opacity)

**Audio:**
- VO: "Until now." (sharp, punchy — delivered at frame ~160)
- SFX: crisp whoosh on wave draw start (`@remotion/sfx` whoosh)
- SFX: low sub-bass hit when image lands center
- Music: beat drop / silence at frame 150, then rebuilds

**Key code patterns:**
- `evolvePath(progress, waveSvgPath)` where progress = `interpolate(frame, [155, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`
- Spring for center image: `spring({ frame: frame - 210, fps: 30, config: { damping: 15, stiffness: 100 } })`
- Wave SVG path data: `M 0 960 C 108 960, 162 480, 270 480 C 378 480, 432 1440, 540 1440 C 648 1440, 702 320, 810 320 C 864 320, 945 480, 1080 480` (scaled to 1080px width, centered vertically in 1920px height)

---

### Beat 3: The Reveal (Frames 360–690, 0:12–0:23)

**Purpose:** Show Signal's core value — winner vs. loser comparison with clear, labeled differences.

**Visuals:**
- Frame 360: centered image splits into two side-by-side panels (spring animation, ~15 frames)
  - Left panel: "loser" reel with red-tinted overlay (`rgba(255, 59, 48, 0.15)`)
  - Right panel: "winner" reel with green-tinted overlay (`rgba(52, 199, 89, 0.15)`)
  - Thin white divider line between panels (1px, 50% opacity)
- Frames 375–480: glass badges fly in with staggered springs
  - Badge 1 (frame 375): "Weak Open" (red) on left
  - Badge 2 (frame 383): "Strong Hook" (green) on right
  - Badge 3 (frame 391): "Late Caption" (red) on left
  - Badge 4 (frame 399): "Text Timing" (green) on right
  - Each badge: `spring({ frame: localFrame, fps: 30, config: { damping: 12, stiffness: 180 }, delay: i * 8 })`
- Frames 480–510: both panels slide out left, new comparison pair slides in from right
- Frames 510–600: second comparison with new badges ("No Audio Sync" red / "Audio Match" green)
- Frames 600–690: hold on second pair with badges visible, slow zoom-in for emphasis

**Badge styling:**
- Winner badge: `background: rgba(52, 199, 89, 0.15)`, `border: 1px solid rgba(52, 199, 89, 0.3)`, `color: #34C759`
- Loser badge: `background: rgba(255, 59, 48, 0.15)`, `border: 1px solid rgba(255, 59, 48, 0.3)`, `color: #FF3B30`
- Both: `backdrop-filter: blur(8px)`, `border-radius: 20px`, `padding: 6px 14px`, Inter 600, 13px
- Scale-in entrance via spring

**Image pairing plan:**
- Pair 1: `find_twins_1.jpg` (loser) vs `winning_twins_1.jpg` (winner)
- Pair 2: `find_twins_3.jpg` (loser) vs `winning_twins_3.jpg` (winner)
- Pair 3: `what_winners_do_1.jpg` (loser) vs `winning_twins_5.jpg` (winner)

**Audio:**
- VO: "Signal finds what winners do differently." (frames 360–420)
- VO: "So your next reel isn't a guess." (frames 480–540)
- SFX: subtle UI click on each badge entrance (`@remotion/sfx` mouse-click, volume 0.2)
- Music: building energy, rhythmic

---

### Beat 4: CTA (Frames 690–900, 0:23–0:30)

**Purpose:** Brand moment and call to action.

**Visuals:**
- Frame 690: Signal wave wipe clears the comparison (same wave animation as Beat 2, but as a full-screen wipe transition)
- Frame 720: dark background (#0A0A0A) fully revealed
- Frames 720–780: Signal wave logo draws in center of screen using `evolvePath()`. Logo is the brand SVG wave path, larger (width ~400px), with gradient stroke and drop-shadow glow.
- Frame 780: "signal.ai" text fades up below logo — Inter 700, 28px, white with `.ai` in 50% opacity white
- Frame 810: "Try Signal free" fades up below — Inter 500, 18px, 70% opacity white
- Frames 850–900: subtle light sweep across logo (animated linear gradient, left-to-right)
- Optional: `signal-ai.io` URL in small monospace text at bottom (JetBrains Mono, 12px, 30% opacity)

**Audio:**
- VO: "This is Signal." (frames 720–780)
- Music: resolves cleanly, fade out by frame 870
- No SFX

**Key code patterns:**
- Logo evolvePath: `interpolate(frame, [720, 780], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`
- Text fade: `interpolate(frame, [780, 810], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`
- Light sweep: `interpolate(frame, [850, 900], [-100, 200])` mapped to gradient position

---

## Technical Architecture

### Project Structure

```
signal-video/
  src/
    index.ts              # registerRoot()
    Root.tsx               # Composition registration (1080x1920, 30fps, 900 frames)
    SignalAd.tsx           # Main composition — assembles all beats
    beats/
      Beat1_Flood.tsx      # Chaotic reel grid
      Beat2_Scan.tsx       # Freeze + wave scan
      Beat3_Reveal.tsx     # Winner/loser comparison
      Beat4_CTA.tsx        # Logo + call to action
    components/
      ReelTile.tsx         # Single reel thumbnail with noise drift
      ReelGrid.tsx         # Grid layout of ReelTiles
      WaveScan.tsx         # Animated Signal wave SVG path
      ComparisonPanel.tsx  # Side-by-side winner/loser layout
      GlassBadge.tsx       # Glass-morphism comparison label
      SignalLogo.tsx       # Animated brand logo with light sweep
      LightSweep.tsx       # Horizontal light sweep effect
    utils/
      timing.ts            # Frame constants per beat, FPS, dimensions
      colors.ts            # Brand color palette
      wavePath.ts          # Signal wave SVG path data
    types/
      index.ts             # Shared types
  public/
    reels/                 # 3 video clips (renamed to short, clean filenames)
      reel-food.mp4
      reel-floor.mp4
      reel-trapdoor.mp4
    thumbnails/            # 13 JPG reel thumbnails (organized)
      find-twins-1.jpg ... find-twins-4.jpg
      winning-twins-1.jpg ... winning-twins-5.jpg
      what-winners-do-1.jpg ... what-winners-do-3.jpg
      signal-analysis-1.jpg
    audio/
      voiceover.mp3        # Full VO track (generated via Higgsfield/ElevenLabs)
      music.mp3            # Background music track
```

### Key Constants

```typescript
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION = 900; // 30 seconds

export const BEATS = {
  flood:  { from: 0,   duration: 150 },
  scan:   { from: 150, duration: 210 },
  reveal: { from: 360, duration: 330 },
  cta:    { from: 690, duration: 210 },
} as const;
```

### Dependencies

```json
{
  "remotion": "^4.0.0",
  "@remotion/cli": "^4.0.0",
  "@remotion/media": "^4.0.0",
  "@remotion/noise": "^4.0.0",
  "@remotion/paths": "^4.0.0",
  "@remotion/sfx": "^4.0.0",
  "@remotion/google-fonts": "^4.0.0",
  "@remotion/animation-utils": "^4.0.0",
  "react": "^18.0.0",
  "react-dom": "^18.0.0"
}
```

Not needed (removed from original plan): `@remotion/three` (no 3D), `@remotion/transitions` (using custom wave wipe instead), `@remotion/light-leaks` (too heavy for mobile-focused render).

### Remotion Rules (from official skills)

- All animations driven by `useCurrentFrame()` — no CSS transitions, no `@keyframes`, no Tailwind `animate-*`
- All `interpolate()` calls must include `extrapolateLeft: 'clamp'` and `extrapolateRight: 'clamp'`
- Use `random('seed')` for deterministic randomness — never `Math.random()`
- Use `<Img>` from `remotion`, `<Video>` from `@remotion/media`, `<Audio>` from `@remotion/media`
- Use `staticFile()` for all assets in `public/`
- Use `premountFor={30}` on Sequences to prevent flash
- Load fonts via `@remotion/google-fonts` with explicit weights: `['400', '500', '600', '700', '800']`
- `React.memo()` on ReelTile, GlassBadge, and other repeated components
- `useMemo()` for noise calculations and tile position arrays

### Render Command

```bash
npx remotion render SignalAd --codec h264 --crf 18
```

---

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#0A0A0A` | Dark background (Beat 4, overlays) |
| `ink` | `#1E1B24` | Secondary dark |
| `wavePurple` | `#8b5cf6` | Wave gradient start |
| `waveMagenta` | `#d946ef` | Wave gradient 30% |
| `waveOrange` | `#f97316` | Wave gradient 70% |
| `waveBlue` | `#3b82f6` | Wave gradient end |
| `winGreen` | `#34C759` | Winner badge text |
| `winGreenBg` | `rgba(52, 199, 89, 0.15)` | Winner badge background |
| `failRed` | `#FF3B30` | Loser badge text |
| `failRedBg` | `rgba(255, 59, 48, 0.15)` | Loser badge background |
| `textPrimary` | `#FFFFFF` | Headlines, CTA |
| `textSecondary` | `rgba(255, 255, 255, 0.7)` | Subtitles |
| `textTertiary` | `rgba(255, 255, 255, 0.4)` | URL, secondary info |
| `glass` | `rgba(255, 255, 255, 0.12)` | Glass morphism bg |
| `glassBorder` | `rgba(255, 255, 255, 0.18)` | Glass border |

---

## Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| VO text overlay (if shown) | Inter | 800 | 32px |
| Badge labels | Inter | 600 | 13px |
| Brand name "signal.ai" | Inter | 700 | 28px |
| CTA "Try Signal free" | Inter | 500 | 18px |
| URL "signal-ai.io" | JetBrains Mono | 400 | 12px |

---

## Audio Architecture

| Layer | File | Volume | Timing |
|-------|------|--------|--------|
| Music | `music.mp3` | 0.4 | Full duration, fade out frames 850–900 |
| Voiceover | `voiceover.mp3` | 1.0 | Full duration, timed to beats |
| SFX: whoosh | `@remotion/sfx` whoosh | 0.5 | Frame 155 (wave scan start) |
| SFX: sub-bass | `@remotion/sfx` vine-boom | 0.6 | Frame 210 (image lands center) |
| SFX: clicks | `@remotion/sfx` mouse-click | 0.2 | Frames 375, 383, 391, 399 (badge entrances) |

**VO timing (approximate, adjust to actual audio file):**
- "Millions of reels. No way to know what works." → Frames 10–130
- "Until now." → Frames 160–190
- "Signal finds what winners do differently." → Frames 360–420
- "So your next reel isn't a guess." → Frames 480–540
- "This is Signal." → Frames 720–780

---

## Asset Checklist

### Ready (already have)
- [x] 13 reel thumbnail JPGs (in `Reels Pics/` folder)
- [x] 3 reel video clips, 720x1280, ~8s each (in `Reels Pics/` folder)
- [x] Signal wave logo SVG path (from `SignalLogo.tsx` in current UI code)
- [x] Brand color palette (from `index.css` design tokens)

### Need to generate/source
- [ ] AI voiceover — full VO track via Higgsfield/ElevenLabs (Roman voice, Eleven v3)
- [ ] Background music — 30s dark electronic/minimal tech (Artlist, Epidemic Sound, or Higgsfield)
- [x] Sub-bass hit SFX — using `@remotion/sfx` vine-boom (built-in, no sourcing needed)

### Asset preparation (during implementation)
- [ ] Copy and rename reel clips to `public/reels/` with clean filenames
- [ ] Copy and rename thumbnails to `public/thumbnails/` with clean filenames
- [ ] Place VO and music in `public/audio/`

---

## What This Spec Intentionally Excludes

- **Product UI screenshots** — the user explicitly wants to avoid committing to a specific interface design
- **3D effects** — unnecessary complexity for a 30s mobile-first ad
- **TransitionSeries** — using a custom wave wipe instead for brand consistency
- **Landscape/square variants** — single 9:16 vertical format for now (other formats saved in `docs/video-ideas-backlog.md`)
