# Signal "Dashboard Reveal" — 30s Social Ad V3

## Overview

A 30-second social ad for Signal (signal-ai.io) built with Remotion. Shows the actual product through animated UI components that assemble into a complete dashboard. Light mode, warm aesthetic, high-end Dribbble-quality animations.

**Format:** 1080x1920 (9:16 vertical), 30fps, 900 total frames  
**Codec:** H.264, CRF 18  
**Style:** Animated product demo — floating UI components that converge into a phone mockup  
**Color mode:** Light (warm-bg #FAF9F6, lilac accents, dark cards)  
**CTA:** "Try Signal free" → signal-ai.io  

---

## Global Animation Standards

Every animation must feel premium. No basic fade-in/spring-out.

- **Entrances:** Elastic overshoot with settle using `Easing.bezier(0.34, 1.56, 0.64, 1)`, slight rotation on entry, staggered cascades (4-8 frame delays)
- **Micro-interactions:** Subtle float/breathe on idle elements (slow sine wave on Y position), soft shadow depth changes, pulse glow on key numbers
- **Scene transitions:** Elements morph/flow into the next scene's elements — nothing just appears or disappears
- **Parallax depth:** Foreground elements move faster than background, floating gradient orbs at different speeds
- **Accent details:** Soft gradient orbs (lilac/purple, 10-15% opacity) floating in background, subtle grain texture overlay, light bloom on brand colors
- **Easing:** Custom bezier curves for elastic feel, layered interpolate chains for multi-property animations
- **Polish:** Rounded motion paths, elements overshoot then settle, nothing feels mechanical, final frame has gentle motion (never fully static)

### Implementation approach
- `@remotion/animation-utils` for `makeTransform()` combining multiple transforms
- `Easing.bezier()` for custom curves
- Layered `interpolate()` chains for complex multi-property animations
- `@remotion/paths` with `evolvePath()` for organic drawing animations
- `noise2D` from `@remotion/noise` for organic idle float

---

## Color Palette (Light Mode)

| Token | Value | Usage |
|-------|-------|-------|
| `warmBg` | `#FAF9F6` | Primary background |
| `card` | `#FFFFFF` | Card backgrounds |
| `darkCard` | `#1E1B24` | Creator Score card, accents |
| `ink` | `#1E1B24` | Primary text |
| `inkLight` | `#6B6375` | Secondary text |
| `lilac` | `#E9D5FF` | Highlight, badges, accents |
| `lilacDark` | `#A855F7` | Active accent, progress bars |
| `wavePurple` | `#8b5cf6` | Wave gradient start |
| `waveMagenta` | `#d946ef` | Wave gradient 30% |
| `waveOrange` | `#f97316` | Wave gradient 70% |
| `waveBlue` | `#3b82f6` | Wave gradient end |
| `winGreen` | `#34C759` | Winner/positive indicators |
| `failRed` | `#FF3B30` | Loser/negative indicators |
| `orbLilac` | `rgba(168, 85, 247, 0.1)` | Floating gradient orb |
| `orbPurple` | `rgba(139, 92, 246, 0.08)` | Floating gradient orb |

---

## Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Creator Score number | Inter | 900 | 140px |
| KPI values | Inter | 700 | 32px |
| KPI labels | Inter | 400 | 14px |
| Hero text ("Stop guessing") | Inter | 800 | 56px |
| Insight badges | Inter | 600 | 16px |
| Comparison values | Inter | 600 | 18px |
| CTA button text | Inter | 700 | 22px |
| Brand "signal.ai" | Inter | 700 | 28px |
| URL "signal-ai.io" | JetBrains Mono | 400 | 14px |

---

## Scene Breakdown

### Scene 1: The Hook — Creator Score (Frames 0–120, 0:00–0:04)

**Purpose:** Pattern interrupt with a big animated number — signals "data tool" immediately.

**Visuals:**
- Warm background (#FAF9F6)
- 2-3 reel thumbnails drift slowly at 10% opacity in background (parallax, using noise2D)
- Floating gradient orbs (lilac, purple) drift behind everything
- **Creator Score card** (dark bg #1E1B24, rounded 20px) enters from below with elastic overshoot:
  - Large "72" counts up from 0 using interpolate, Inter 900, 140px, white
  - "/100" in smaller text (24px, 50% opacity) next to the number
  - Lilac progress bar (#A855F7) fills from 0% to 72% synced with the counter
  - "+8 pts this month" with green arrow fades in after counter finishes
- **4 KPI mini cards** cascade in below the score card with staggered elastic entrances (4-frame delays):
  - "23" / "Analyses" (white card, subtle shadow)
  - "Top 12%" / "Niche Rank" 
  - "3.2x" / "Match Rate"
  - "+8" / "This Month" (green accent)
- Each KPI card has a micro float/breathe animation after settling

**Audio:**
- Music starts (0.35 volume, fades in over 10 frames)
- VO starts at ~frame 90: "Millions of reels..."

### Scene 2: The Analysis Flow (Frames 120–300, 0:04–0:10)

**Purpose:** Show core product action — upload, scan, get insights.

**Visuals:**
- Creator Score card + KPIs gracefully scale down (0.8x) and drift to top-left, becoming background context
- A **reel thumbnail card** (one of the real `winning-twins` images) enters center-screen with elastic bounce:
  - Rounded 16px corners, white border, subtle shadow on warm-bg
  - 9:16 aspect ratio, approximately 300x534px
- **Signal wave scan** draws across the thumbnail using `evolvePath()`:
  - The wave path (brand gradient: purple→magenta→orange→blue) draws left-to-right over ~1.5 seconds
  - As it passes, a subtle gradient glow follows it
  - Stroke width 6px with feGaussianBlur glow filter
- After scan completes, **insight badges** spring in around the thumbnail with elastic overshoot + slight rotation:
  - Top-right: "Strong Hook" (green bg pill)
  - Left: "Weak Audio" (red bg pill)  
  - Bottom: "Top 15%" (lilac border pill)
- A **percentile circle** appears on top-right corner of the card: "78th" in a lilac filled circle
- Gradient orbs continue drifting in background

**Audio:**
- VO: "...No way to know what works. Until now."
- SFX: Subtle whoosh when wave scan starts

### Scene 3: The Comparison Reveal (Frames 300–540, 0:10–0:18)

**Purpose:** Show the core product value — WHY one reel wins and another loses.

**Visuals:**
- The scanned thumbnail card **splits** into two cards that slide apart with spring animation:
  - Left card: `find-twins-1.jpg` with subtle red top-border (3px), label "FLOPPED" in red below
  - Right card: `winning-twins-1.jpg` with green top-border, label "WENT VIRAL" in green below
  - Small "VS" circle badge between them (dark bg, white text)
- Below the cards, **comparison insight rows** appear with staggered elastic cascades (8-frame delay each):
  - Row 1: "Hook Timing" — left "2.3s" (red text) | right "0.8s" (green text + checkmark)
  - Row 2: "Text Overlay" — left "None" (red) | right "Bold CTA" (green + checkmark)
  - Row 3: "Audio Match" — left "Generic" (red) | right "Trending" (green + checkmark)
- Each row is a white card with left/right sections, subtle shadow
- Animated SVG connector lines draw from each comparison card down to the rows
- Gradient orbs continue

**Audio:**
- VO: "Signal finds what winners do differently."
- SFX: Subtle click on each comparison row appearance

### Scene 4: The Promise (Frames 540–750, 0:18–0:25)

**Purpose:** The product feels real. Dashboard assembling. Emotional hook.

**Visuals:**
- Comparison cards gracefully shrink and fly back, **morphing into** a horizontal row of 5 **mini analysis cards** that slide in from right with cascading elastic bounce:
  - Each mini card: small thumbnail, percentile badge (top-right), niche label below
  - Cards use real thumbnails from the existing assets
- Above the row, **typewriter text** with highlighter effect:
  - "Stop guessing." types in character by character (~2 chars/frame)
  - A lilac highlighter brush stroke (#E9D5FF) animates behind "guessing" after it finishes typing
  - New line: "Start knowing." types in bold, with a subtle glow pulse on "knowing"
- Below the card row, **3 Niche Pulse trend cards** fade up with stagger:
  - "Hook Trend" / "Format Trend" / "Audio Trend"
  - Each contains a tiny animated spark-line SVG chart (gradient line rising)
- **Floating gradient orbs** (lilac, soft purple) continue drifting for depth

**Audio:**
- VO: "So your next reel isn't a guess."

### Scene 5: The CTA — Dashboard Pull-back (Frames 750–900, 0:25–0:30)

**Purpose:** All pieces assemble into the real product. CTA.

**Visuals:**
- All floating elements **converge into a phone mockup frame**:
  - Phone frame fades in with subtle 3D perspective tilt (slight rotateY settles to flat)
  - Rounded rect frame with notch silhouette, subtle shadow, light bezel
  - Inside, all dashboard sections stack top-to-bottom with micro elastic bounces (4-frame stagger):
    - Welcome Header (greeting + niche badge)
    - Creator Score card (from Scene 1)
    - KPI strip (from Scene 1)
    - Recent Analyses row (from Scene 4)
    - Niche Pulse cards (from Scene 4)
- Phone settles center-screen, scales to ~65% to make room
- **Signal wave logo** draws below phone with `evolvePath()` + glow
- **"signal.ai"** fades up (Inter 700, 28px, ink color, ".ai" in inkLight)
- **"Try Signal free"** appears in a pill button (lilac-to-purple gradient bg, white text, shimmer/light sweep animation)
- **"signal-ai.io"** in JetBrains Mono at bottom
- Gradient orbs continue floating — final frame is alive, not frozen

**Audio:**
- VO: "This is Signal."
- Music resolves, fades out over last 50 frames

---

## Technical Architecture

### Project Structure

```
signal-video/src/
  index.ts                    # registerRoot()
  Root.tsx                    # Composition registration
  SignalAd.tsx                # Main composition — sequences + audio
  beats/
    Beat1-Hook.tsx            # Creator Score + KPIs
    Beat2-Analysis.tsx        # Reel scan + insights
    Beat3-Compare.tsx         # Winner vs Loser reveal
    Beat4-Promise.tsx         # Dashboard row + typewriter
    Beat5-CTA.tsx             # Phone mockup + CTA
  components/
    CreatorScoreCard.tsx      # Animated score with counter + progress bar
    KPICard.tsx               # Single KPI metric card
    ReelCard.tsx              # Reel thumbnail in card frame
    WaveScan.tsx              # Signal wave scan animation
    InsightBadge.tsx          # Green/red/lilac insight pills
    ComparisonRow.tsx         # Side-by-side metric comparison
    MiniAnalysisCard.tsx      # Small analysis card for the row
    TypewriterText.tsx        # Typewriter + highlighter effect
    SparkLine.tsx             # Small animated trend chart
    PhoneMockup.tsx           # Phone frame with content slot
    FloatingOrb.tsx           # Background gradient orb
    GradientButton.tsx        # CTA button with shimmer
    SignalLogo.tsx             # Wave logo with evolvePath
  utils/
    timing.ts                 # FPS, dimensions, beat frames
    colors.ts                 # Full color palette
    easing.ts                 # Custom bezier curves
    wavePath.ts               # Signal wave SVG path data
```

### Key Constants

```typescript
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION = 900;

export const BEATS = {
  hook:    { from: 0,   duration: 120 },
  analysis:{ from: 120, duration: 180 },
  compare: { from: 300, duration: 240 },
  promise: { from: 540, duration: 210 },
  cta:     { from: 750, duration: 150 },
} as const;
```

### Custom Easing Presets

```typescript
import { Easing } from 'remotion';

export const ELASTIC_OUT = Easing.bezier(0.34, 1.56, 0.64, 1);
export const SMOOTH_OUT = Easing.bezier(0.25, 0.46, 0.45, 0.94);
export const BOUNCE_OUT = Easing.bezier(0.34, 1.8, 0.64, 1);
```

### Dependencies (already installed)

remotion, @remotion/cli, @remotion/media, @remotion/noise, @remotion/paths, @remotion/sfx, @remotion/google-fonts, @remotion/animation-utils, @remotion/transitions

---

## Audio Architecture

| Layer | File | Volume | Timing |
|-------|------|--------|--------|
| Music | `music.mp3` | 0.35, fade in 10 frames, fade out last 50 frames | Full duration |
| Voiceover | `voiceover.mp3` | 1.0 | Starts at frame ~90 |
| SFX: whoosh | remotion.media/whoosh.wav | 0.4 | Frame ~200 (wave scan) |
| SFX: clicks | remotion.media/mouse-click.wav | 0.15 | Comparison rows (frames 360, 368, 376) |

---

## Asset Checklist

### Already have
- [x] 13 reel thumbnails in `public/thumbnails/`
- [x] 3 reel video clips in `public/reels/`
- [x] Voiceover in `public/audio/voiceover.mp3`
- [x] Music in `public/audio/music.mp3`
- [x] Signal wave SVG path data
- [x] Brand color palette

### No additional assets needed
Everything is built with code — animated UI components, SVG charts, gradient orbs, phone mockup frame. No external images or videos to source.

---

## Implementation Approach: Scene-by-Scene with Approval

Build and render each scene independently, get user approval, then move to the next:

1. Build Scene 1 → render Beat1-Hook → user reviews → approve/adjust
2. Build Scene 2 → render Beat2-Analysis → user reviews → approve/adjust
3. Build Scene 3 → render Beat3-Compare → user reviews → approve/adjust
4. Build Scene 4 → render Beat4-Promise → user reviews → approve/adjust
5. Build Scene 5 → render Beat5-CTA → user reviews → approve/adjust
6. Assemble all + audio → render full SignalAd → final review

Each scene is registered as its own Composition in Root.tsx for isolated preview.
