import type { VideoIdea } from '@/src/types/VideoIdea';

export const mockIdeas: readonly VideoIdea[] = [
  {
    id: 'idea-001',
    title: 'Top 5 Dropshipping Fails Nobody Talks About',
    concept:
      'Break down the most common dropshipping mistakes using real case studies. Each fail gets a quick story, what went wrong, and the one-line fix. End with a CTA asking viewers which fail they have experienced.',
    hook: 'You are losing money on dropshipping and you don\'t even know it. Here are 5 fails that killed real stores.',
    script:
      'Hook (0-3s): Bold text overlay with "5 Dropshipping Fails"\nFail 1 (3-12s): Choosing saturated products — show Google Trends screenshot\nFail 2 (12-21s): Ignoring shipping times — customer DM screenshot\nFail 3 (21-30s): No branded packaging — unboxing comparison\nFail 4 (30-39s): Running ads before testing — wasted ad spend graphic\nFail 5 (39-48s): Skipping supplier vetting — quality horror story\nCTA (48-55s): "Which fail have you made? Drop a number below."',
    suggestedAudio: 'Trending lo-fi beat — "Aesthetic" by Tollan Kim',
    visualLayout:
      'Split screen with numbered list on the left and example screenshots on the right. Use red "X" overlays for each fail. Bold sans-serif text, dark background.',
    positioning:
      'Most dropshipping content is aspirational ("I made $10K in a day"). This takes the opposite angle — learning from failures — which builds more trust and relatability with beginners.',
    targetLength: '55s',
    nicheTags: ['ecommerce', 'dropshipping'],
    status: 'new',
    sourceTrend: 'Dropshipping fail compilations trending +42% this month on TikTok',
    createdAt: '2026-03-20T10:30:00Z',
  },
  {
    id: 'idea-002',
    title: 'Skincare Routine for Oily Skin Under $30',
    concept:
      'Show a complete AM/PM skincare routine using only drugstore products totaling under $30. Each product gets a 5-second spotlight with price tag overlay. End with a before/after comparison.',
    hook: 'Your oily skin routine should not cost more than dinner. Here is the full routine for under $30.',
    script:
      'Hook (0-3s): Price tag falling animation\nAM Routine (3-20s): Cleanser ($6) → Toner ($8) → Moisturizer ($9) → Sunscreen ($7)\nPM Routine (20-35s): Double cleanse → Serum → Night cream\nResults (35-45s): 30-day before/after side-by-side\nCTA (45-50s): "Save this for your next drugstore run."',
    suggestedAudio: 'Voiceover with soft background music — "Get Ready With Me" style',
    visualLayout:
      'Close-up product shots with price tag pop-ups. Clean white/mint aesthetic. Text overlays in rounded pill shapes. Soft lighting throughout.',
    positioning:
      'Differentiates from luxury skincare content by focusing on budget accessibility. The $30 constraint creates a natural hook and makes it actionable.',
    targetLength: '50s',
    nicheTags: ['beauty', 'skincare'],
    status: 'new',
    sourceTrend: 'Budget skincare routines up 38% in search volume this quarter',
    createdAt: '2026-03-21T14:15:00Z',
  },
  {
    id: 'idea-003',
    title: 'The 5-4-3-2-1 Morning Routine That Changed My Productivity',
    concept:
      'Introduce a structured morning routine framework: 5 min movement, 4 min journaling, 3 min cold shower, 2 min meditation, 1 min intention setting. Film as a real morning vlog.',
    hook: 'I tried this 5-4-3-2-1 morning routine for 30 days and my productivity doubled.',
    script:
      'Hook (0-4s): Alarm going off → jump cut to energized morning\n5 min movement (4-12s): Quick workout montage\n4 min journaling (12-18s): Close-up writing with voiceover\n3 min cold shower (18-24s): Reaction shot + benefits text\n2 min meditation (24-28s): Calm breathing close-up\n1 min intention (28-32s): Writing one goal on sticky note\nResults (32-40s): Productivity metrics comparison\nCTA (40-45s): "Try it tomorrow and tell me what happens."',
    suggestedAudio: 'Energetic acoustic background — "Morning Light" by Lakey Inspired',
    visualLayout:
      'Vlog-style with countdown timer overlay for each section. Warm golden-hour lighting. Countdown numbers appear large and bold at each transition.',
    positioning:
      'The numbered countdown format is more memorable and shareable than generic "my morning routine" content. The specific framework gives viewers an actionable system.',
    targetLength: '45s',
    nicheTags: ['productivity', 'lifestyle'],
    status: 'draft',
    sourceTrend: null,
    createdAt: '2026-03-19T08:00:00Z',
  },
  {
    id: 'idea-004',
    title: 'Why Your Reels Get 200 Views (The Algorithm Fix)',
    concept:
      'Explain the 3 key signals Instagram uses to push Reels: watch time, shares, and saves. Show real analytics screenshots and provide one specific fix for each signal.',
    hook: 'Instagram told us exactly why your Reels flop. Here are the 3 fixes.',
    script:
      'Hook (0-3s): Screenshot of low-view Reel analytics\nSignal 1 — Watch Time (3-15s): Show retention graph, explain hook formula\nSignal 2 — Shares (15-25s): Show share metrics, explain "send to a friend" CTA placement\nSignal 3 — Saves (25-35s): Show save metrics, explain value-first content formula\nBefore/After (35-45s): Analytics comparison\nCTA (45-50s): "Follow for more algorithm tips."',
    suggestedAudio: 'Trending podcast-style voiceover — no background music',
    visualLayout:
      'Screen recordings of Instagram analytics with highlight boxes and arrows. Text overlays breaking down each metric. Dark mode aesthetic matching Instagram UI.',
    positioning:
      'Positions as "insider knowledge" rather than generic tips. Using real analytics screenshots adds credibility that most social media tip content lacks.',
    targetLength: '50s',
    nicheTags: ['social media', 'instagram'],
    status: 'approved',
    sourceTrend: 'Instagram algorithm content consistently in top 5 creator education topics',
    createdAt: '2026-03-17T16:45:00Z',
  },
  {
    id: 'idea-005',
    title: '3 Canva Hacks That Make You Look Like a Designer',
    concept:
      'Quick screen recording tutorial showing 3 non-obvious Canva features: custom grids, brand kit shortcuts, and the "align magic" trick. Each hack shown in under 15 seconds.',
    hook: 'Stop making ugly graphics. These 3 Canva hacks will change everything.',
    script:
      'Hook (0-3s): Side-by-side ugly vs polished graphic\nHack 1 — Custom Grids (3-15s): Show grid creation for consistent layouts\nHack 2 — Brand Kit (15-27s): One-click brand color application\nHack 3 — Align Magic (27-38s): Auto-align + distribute spacing\nBefore/After (38-43s): Full design transformation\nCTA (43-48s): "Save this and try hack #2 first — it is a game changer."',
    suggestedAudio: 'Upbeat electronic — "Levitate" by Dyalla',
    visualLayout:
      'Screen recording with zoom-ins on each feature. Cursor highlights with glow effect. Quick cuts between steps with pop-up numbered labels.',
    positioning:
      'Targets the gap between "I use Canva" and "I know Canva." Most Canva tutorials cover basics — these hacks target intermediate users who want professional results.',
    targetLength: '48s',
    nicheTags: ['design', 'tools'],
    status: 'approved',
    sourceTrend: 'Canva tutorial searches up 25% month-over-month',
    createdAt: '2026-03-18T11:20:00Z',
  },
  {
    id: 'idea-006',
    title: 'How I Edit Reels in 10 Minutes (Full Workflow)',
    concept:
      'Real-time screen recording of editing a Reel from raw footage to final export in CapCut. Show the exact steps: import, trim, text, transitions, audio sync, export settings.',
    hook: 'I edit all my Reels in under 10 minutes. Here is the exact workflow.',
    script:
      'Hook (0-3s): Timer starting + final Reel preview\nStep 1 — Import & Rough Cut (3-12s): Drag clips, trim to best moments\nStep 2 — Text & Captions (12-22s): Auto-caption + style customization\nStep 3 — Transitions (22-30s): 3 go-to transitions that work every time\nStep 4 — Audio Sync (30-38s): Beat-matching technique\nStep 5 — Export (38-42s): Optimal export settings\nCTA (42-48s): "Bookmark this for your next editing session."',
    suggestedAudio: 'Voiceover walkthrough with subtle background beat',
    visualLayout:
      'Picture-in-picture: small facecam corner + full CapCut screen recording. Step numbers appear as floating badges. Speed ramping on repetitive parts.',
    positioning:
      'The "10 minutes" time constraint creates urgency and appeals to creators who avoid editing because it feels time-consuming. Showing real-time builds credibility.',
    targetLength: '48s',
    nicheTags: ['editing', 'tools'],
    status: 'create',
    sourceTrend: 'CapCut editing tutorials consistently high engagement in creator niche',
    createdAt: '2026-03-16T09:30:00Z',
  },
  {
    id: 'idea-007',
    title: 'POV: You Follow Every Instagram Guru\'s Advice',
    concept:
      'Satirical skit showing someone following contradictory advice from different Instagram gurus. "Post at 5 AM!" vs "Post at 9 PM!" — shows the absurdity of conflicting tips.',
    hook: 'POV: You actually follow every Instagram guru\'s advice at the same time.',
    script:
      'Hook (0-3s): Overwhelmed face staring at phone\nConflict 1 (3-10s): "Post 3 times a day!" vs "Quality over quantity!"\nConflict 2 (10-17s): "Use 30 hashtags!" vs "Hashtags are dead!"\nConflict 3 (17-24s): "Go viral!" vs "Build a community!"\nBreakdown (24-30s): Comedian-style frustration montage\nPunchline (30-35s): Just posts a selfie — it goes viral\nCTA (35-40s): "Tag someone who needs to hear this."',
    suggestedAudio: 'Trending comedic sound — dramatic music for contradictions',
    visualLayout:
      'Split screen for contradictions. Quick zoom cuts for comedic effect. Text overlays with contrasting colors (red vs blue) for each contradicting piece of advice.',
    positioning:
      'Comedy angle differentiates from the sea of serious social media advice content. Relatability drives shares. The "tag someone" CTA leverages the humor for organic reach.',
    targetLength: '40s',
    nicheTags: ['comedy', 'social media'],
    status: 'rejected',
    sourceTrend: 'POV format remains top-3 most engaging Reel format',
    createdAt: '2026-03-15T13:00:00Z',
  },
] as const;

export const mockGeneratedIdea: VideoIdea = {
  id: 'idea-generated-001',
  title: 'The "Lazy" Content Strategy That Gets 10x More Saves',
  concept:
    'Reveal a content repurposing strategy where one long-form video becomes 5 short-form pieces. Show the exact breakdown: hook clip, tutorial clip, behind-the-scenes, bloopers, and quote card.',
  hook: 'The laziest creators get the most saves. Here is their secret strategy.',
  script:
    'Hook (0-3s): "Lazy" text with relaxed pose\nThe Strategy (3-10s): Explain 1-to-5 repurposing concept\nBreakdown (10-35s): Show each of the 5 content pieces being created from one video\nResults (35-42s): Analytics showing save rates for repurposed content\nCTA (42-48s): "Save this strategy and try it with your next video."',
  suggestedAudio: 'Chill lo-fi beat with soft voiceover',
  visualLayout:
    'Flow chart animation showing one video splitting into five. Each piece gets a quick preview. Clean minimal aesthetic with pastel accent colors.',
  positioning:
    'Reframes "repurposing" (which sounds boring) as a "lazy" strategy (which sounds appealing). The save-focused angle means the content itself drives saves.',
  targetLength: '48s',
  nicheTags: ['content strategy', 'social media'],
  status: 'new',
  sourceTrend: 'Content repurposing strategies trending among mid-tier creators',
  createdAt: new Date().toISOString(),
};
