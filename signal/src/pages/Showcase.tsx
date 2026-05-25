/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion, useMotionValue, useTransform, animate } from "motion/react";
import { Link } from "react-router-dom";
import { Bitcoin, Pause, Play, RotateCcw, ArrowLeft, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatUsd } from "../lib/useBitcoinPrice";

interface Scene {
  id: string;
  durationMs: number;
}

const SCENES: Scene[] = [
  { id: "intro", durationMs: 3200 },
  { id: "statusbar", durationMs: 4200 },
  { id: "lockscreen", durationMs: 4600 },
  { id: "countdown", durationMs: 4200 },
  { id: "outro", durationMs: 4200 },
];

/** A price value that random-walks so digits visibly move during the video. */
function useTickingPrice(seed = 67250) {
  const [price, setPrice] = useState(seed);
  useEffect(() => {
    const id = window.setInterval(() => {
      setPrice((p) => Math.max(1000, p + (Math.random() - 0.46) * 180));
    }, 1100);
    return () => window.clearInterval(id);
  }, []);
  return price;
}

function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => formatUsd(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.6, ease: "easeOut" });
    return controls.stop;
  }, [value, mv]);
  return <motion.span className={className}>{text}</motion.span>;
}

function CountdownRing() {
  const [n, setN] = useState(15);
  useEffect(() => {
    setN(15);
    const id = window.setInterval(() => setN((v) => (v <= 0 ? 15 : v - 1)), 250);
    return () => window.clearInterval(id);
  }, []);
  const r = 86;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative flex h-56 w-56 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        <motion.circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="#f97316"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: [0, c] }}
          transition={{ duration: 3.75, ease: "linear", repeat: Infinity }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-6xl font-bold tabular-nums text-white">{n}</div>
        <div className="text-xs uppercase tracking-widest text-white/50">seconds</div>
      </div>
    </div>
  );
}

function SceneIntro() {
  return (
    <motion.div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0, rotate: -120, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 14 }}
        className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-400 to-amber-500 shadow-[0_0_80px_rgba(249,115,22,0.5)]"
      >
        <Bitcoin className="h-16 w-16 text-white" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-5xl font-bold tracking-tight text-white sm:text-6xl"
      >
        SatStatus
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-3 text-lg text-white/60"
      >
        Bitcoin, always on your screen.
      </motion.p>
    </motion.div>
  );
}

function SceneStatusBar({ price }: { price: number }) {
  return (
    <div className="flex w-full max-w-md flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="flex w-full items-center justify-between rounded-2xl bg-white/5 px-5 py-3 ring-1 ring-white/10 backdrop-blur"
      >
        <span className="text-sm font-medium tabular-nums text-white">9:41</span>
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 18 }}
          className="flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 ring-1 ring-orange-400/40"
        >
          <Bitcoin className="h-3.5 w-3.5 text-orange-400" />
          <AnimatedNumber value={price} className="text-sm font-semibold text-orange-200 tabular-nums" />
        </motion.div>
        <span className="text-xs text-white/60">100%</span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-10 text-center text-3xl font-semibold text-white"
      >
        It lives in your <span className="text-orange-400">status bar</span>.
      </motion.p>
    </div>
  );
}

function SceneLockScreen({ price }: { price: number }) {
  const rows = [
    { d: 0.2, content: "label" },
    { d: 0.45, content: "price" },
    { d: 0.7, content: "spark" },
  ];
  return (
    <div className="flex w-full max-w-sm flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-md"
      >
        {rows.map((r) => (
          <motion.div
            key={r.content}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: r.d }}
          >
            {r.content === "label" && (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-white/80">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500">
                    <Bitcoin className="h-4 w-4 text-white" />
                  </span>
                  Bitcoin
                </span>
                <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-semibold text-green-400">
                  <TrendingUp className="h-3 w-3" /> +2.41%
                </span>
              </div>
            )}
            {r.content === "price" && (
              <div className="mt-3">
                <AnimatedNumber value={price} className="text-4xl font-bold tabular-nums text-white" />
              </div>
            )}
            {r.content === "spark" && (
              <svg viewBox="0 0 240 60" className="mt-3 w-full">
                <motion.path
                  d="M0,45 L30,40 L60,48 L90,30 L120,34 L150,20 L180,26 L210,12 L240,18"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1.4, ease: "easeInOut" }}
                />
              </svg>
            )}
          </motion.div>
        ))}
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="mt-8 text-center text-3xl font-semibold text-white"
      >
        And on your <span className="text-orange-400">lock screen</span>.
      </motion.p>
    </div>
  );
}

function SceneCountdown() {
  return (
    <div className="flex flex-col items-center">
      <CountdownRing />
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-center text-3xl font-semibold text-white"
      >
        Refreshing every <span className="text-orange-400">15 seconds</span>.
      </motion.p>
    </div>
  );
}

function SceneOutro() {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500"
      >
        <Bitcoin className="h-11 w-11 text-white" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 max-w-lg text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
      >
        Stop opening apps to check the price.
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8"
      >
        <Link
          to="/"
          className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-400"
        >
          Open SatStatus
        </Link>
      </motion.div>
    </div>
  );
}

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [runId, setRunId] = useState(0);
  const price = useTickingPrice();
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setTimeout(() => {
      setIndex((i) => (i + 1) % SCENES.length);
    }, SCENES[index].durationMs);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, playing, runId]);

  const restart = () => {
    setIndex(0);
    setPlaying(true);
    setRunId((r) => r + 1);
  };

  const scene = SCENES[index];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* cinematic backdrop */}
      <motion.div
        key={`bg-${scene.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/3 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/20 blur-[160px]" />
        <div className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-700/20 blur-[150px]" />
      </motion.div>

      {/* top bar */}
      <div className="relative z-20 flex items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to app
        </Link>
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">Hyper Motion Showcase</span>
      </div>

      {/* progress segments */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl gap-1.5 px-6">
        {SCENES.map((s, i) => (
          <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
            <motion.div
              key={`${s.id}-${runId}-${i === index ? "active" : "idle"}`}
              className="h-full rounded-full bg-orange-400"
              initial={{ width: i < index ? "100%" : "0%" }}
              animate={{ width: i < index ? "100%" : i === index && playing ? "100%" : i === index ? "30%" : "0%" }}
              transition={{ duration: i === index && playing ? s.durationMs / 1000 : 0.3, ease: "linear" }}
            />
          </div>
        ))}
      </div>

      {/* stage */}
      <div className="relative z-10 flex min-h-[64vh] items-center justify-center px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scene.id}-${runId}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex w-full items-center justify-center"
          >
            {scene.id === "intro" && <SceneIntro />}
            {scene.id === "statusbar" && <SceneStatusBar price={price} />}
            {scene.id === "lockscreen" && <SceneLockScreen price={price} />}
            {scene.id === "countdown" && <SceneCountdown />}
            {scene.id === "outro" && <SceneOutro />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* controls */}
      <div className="relative z-20 flex items-center justify-center gap-3 pb-10">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
        </button>
        <button
          onClick={restart}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20"
          aria-label="Restart"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </div>

      <p className="relative z-20 pb-8 text-center text-xs text-white/30">
        Tip: screen-record this page to export the clip as a shareable video.
      </p>
    </div>
  );
}
