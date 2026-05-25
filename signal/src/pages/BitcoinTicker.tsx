/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Bitcoin, Github, PlayCircle, Smartphone, Lock, RefreshCw, Bell } from "lucide-react";
import { useState } from "react";
import PhoneFrame from "../components/PhoneFrame";
import { formatChange, formatUsd, useBitcoinPrice } from "../lib/useBitcoinPrice";

const INTERVALS = [
  { label: "5s", ms: 5000 },
  { label: "15s", ms: 15000 },
  { label: "30s", ms: 30000 },
  { label: "60s", ms: 60000 },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, type: "spring" as const, stiffness: 120, damping: 18 },
  }),
};

export default function BitcoinTicker() {
  const [intervalMs, setIntervalMs] = useState(15000);
  const btc = useBitcoinPrice(intervalMs);
  const up = (btc.change24h ?? 0) >= 0;

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      {/* ambient glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/4 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-orange-600/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[30rem] w-[30rem] rounded-full bg-purple-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-10">
        {/* nav */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500">
              <Bitcoin className="h-5 w-5 text-white" />
            </span>
            <span className="text-lg font-semibold tracking-tight">SatStatus</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/showcase"
              className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/5"
            >
              <PlayCircle className="h-4 w-4" /> Watch the motion video
            </Link>
          </div>
        </header>

        {/* hero + phone */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
              Live BTC · refreshes every {INTERVALS.find((i) => i.ms === intervalMs)?.label}
            </motion.span>

            <motion.h1
              custom={0}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
            >
              Bitcoin in your
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                status bar
              </span>{" "}
              &amp; lock screen.
            </motion.h1>

            <motion.p
              custom={1}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-5 max-w-md text-lg text-white/60"
            >
              The live price, always on screen, ticking on a schedule you set. No app switching, no refreshing — just glance down.
            </motion.p>

            {/* live readout */}
            <motion.div
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-7 flex items-baseline gap-3"
            >
              <span className="text-4xl font-bold tabular-nums">{formatUsd(btc.price)}</span>
              <span className={`text-sm font-semibold ${up ? "text-green-400" : "text-red-400"}`}>
                {formatChange(btc.change24h)} 24h
              </span>
            </motion.div>

            {/* interval control */}
            <motion.div custom={3} variants={fade} initial="hidden" animate="show" className="mt-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/40">
                <RefreshCw className="h-3.5 w-3.5" /> Update interval
              </div>
              <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
                {INTERVALS.map((opt) => (
                  <button
                    key={opt.ms}
                    onClick={() => setIntervalMs(opt.ms)}
                    className={`relative rounded-lg px-4 py-2 text-sm font-medium transition ${
                      intervalMs === opt.ms ? "text-black" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {intervalMs === opt.ms && (
                      <motion.span
                        layoutId="interval-pill"
                        className="absolute inset-0 rounded-lg bg-orange-400"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{opt.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.15 }}
            className="flex justify-center"
          >
            <PhoneFrame btc={btc} />
          </motion.div>
        </div>

        {/* feature row */}
        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Smartphone, title: "Status bar pill", body: "A compact live price sits in the top bar, visible from any app." },
            { icon: Lock, title: "Lock screen widget", body: "Big price, 24h change and a sparkline — readable at a glance." },
            { icon: Bell, title: "On your schedule", body: "Pick 5s / 15s / 30s / 60s. The ticker keeps itself current." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <f.icon className="h-6 w-6 text-orange-400" />
              <div className="mt-3 font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-white/55">{f.body}</div>
            </motion.div>
          ))}
        </div>

        {/* honest "real phone" note */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <h2 className="text-2xl font-semibold">Getting this onto your actual phone</h2>
          <p className="mt-3 max-w-3xl text-white/60">
            This page is a fully working web demo of the experience. The status bar / lock screen behaves
            differently per platform, so here is the honest, no-magic path to the real thing:
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-black/30 p-5">
              <div className="text-sm font-semibold text-green-400">Android (true status bar)</div>
              <p className="mt-2 text-sm text-white/60">
                A foreground service posts a persistent notification with a custom icon/text. Android renders
                that in the status bar, and a lock-screen App Widget shows the full card. A 15s
                <code className="mx-1 rounded bg-white/10 px-1">WorkManager</code>/handler loop refreshes it. This
                is the only mainstream OS that lets a third-party app draw into the status bar.
              </p>
            </div>
            <div className="rounded-2xl bg-black/30 p-5">
              <div className="text-sm font-semibold text-sky-400">iPhone (Lock Screen + Dynamic Island)</div>
              <p className="mt-2 text-sm text-white/60">
                iOS doesn&apos;t allow the status bar, but a WidgetKit Lock Screen widget + a Live Activity in the
                Dynamic Island gets you the always-on price. Background refresh is throttled by iOS, so a true 15s
                cadence needs a push-driven Live Activity update.
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm text-white/40">
            Add this page to your home screen (PWA) for a full-screen version today, or use it as the design spec
            for the native build above.
          </p>
        </div>

        <footer className="mt-16 flex flex-col items-center gap-2 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          <div className="flex items-center gap-2">
            <Github className="h-4 w-4" /> Built with React + Motion
          </div>
          <div>Price data: CoinGecko public API · falls back to a simulated feed offline.</div>
        </footer>
      </div>
    </div>
  );
}
