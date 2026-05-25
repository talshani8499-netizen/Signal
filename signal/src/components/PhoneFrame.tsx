/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from "motion/react";
import { Bitcoin, Bell, Signal, Wifi, BatteryFull, TrendingUp, TrendingDown } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type BitcoinState,
  formatChange,
  formatUsd,
} from "../lib/useBitcoinPrice";
import Sparkline from "./Sparkline";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function directionColor(dir: BitcoinState["direction"], change: number | null) {
  if (change != null) return change >= 0 ? "#22c55e" : "#ef4444";
  return dir === "down" ? "#ef4444" : "#22c55e";
}

/** Price text that flashes + slides whenever the value updates. */
function AnimatedPrice({
  value,
  tick,
  color,
  className,
}: {
  value: string;
  tick: number;
  color: string;
  className?: string;
}) {
  return (
    <span className={`relative inline-block tabular-nums ${className ?? ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={tick}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1, color }}
          exit={{ y: -8, opacity: 0, position: "absolute" }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          style={{ left: 0, right: 0 }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function PhoneFrame({ btc }: { btc: BitcoinState }) {
  const now = useClock();
  const color = directionColor(btc.direction, btc.change24h);
  const up = (btc.change24h ?? 0) >= 0;
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const ago =
    btc.lastUpdated == null ? "—" : `${Math.max(0, Math.round((Date.now() - btc.lastUpdated) / 1000))}s ago`;

  return (
    <div className="relative mx-auto w-[300px] h-[620px] rounded-[3rem] bg-neutral-950 p-3 shadow-2xl ring-1 ring-white/10">
      {/* side buttons */}
      <div className="absolute -left-1 top-28 h-12 w-1 rounded-l bg-neutral-800" />
      <div className="absolute -left-1 top-44 h-16 w-1 rounded-l bg-neutral-800" />
      <div className="absolute -right-1 top-36 h-20 w-1 rounded-r bg-neutral-800" />

      <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[#1b1530] via-[#0b1220] to-black">
        {/* wallpaper glow */}
        <div className="pointer-events-none absolute -top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />

        {/* ===== STATUS BAR (the BTC ticker lives here) ===== */}
        <div className="relative z-20 flex h-9 items-center justify-between px-5 pt-1 text-[11px] font-medium text-white">
          <span className="tabular-nums">{time}</span>
          <motion.div
            layout
            className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 backdrop-blur-sm ring-1 ring-white/10"
          >
            <Bitcoin className="h-3 w-3 text-orange-400" />
            <AnimatedPrice
              tick={btc.tick}
              value={formatUsd(btc.price, { compact: true })}
              color={color}
              className="text-[11px] font-semibold"
            />
          </motion.div>
          <span className="flex items-center gap-1">
            <Signal className="h-3 w-3" />
            <Wifi className="h-3 w-3" />
            <BatteryFull className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* notch */}
        <div className="absolute left-1/2 top-1.5 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />

        {/* ===== LOCK SCREEN ===== */}
        <div className="relative z-10 flex h-[calc(100%-2.25rem)] flex-col px-5 pb-6">
          <div className="mt-6 text-center text-white">
            <div className="text-sm font-medium text-white/70">{date}</div>
            <div className="text-7xl font-semibold tracking-tight tabular-nums">{time}</div>
          </div>

          {/* BTC lock-screen widget */}
          <motion.div
            layout
            className="mt-7 rounded-3xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/15"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-white/80">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500/90">
                  <Bitcoin className="h-4 w-4 text-white" />
                </span>
                Bitcoin
              </span>
              <span
                className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
                style={{ backgroundColor: `${color}22`, color }}
              >
                {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {formatChange(btc.change24h)}
              </span>
            </div>

            <div className="mt-2">
              <AnimatedPrice
                tick={btc.tick}
                value={formatUsd(btc.price)}
                color="#ffffff"
                className="text-3xl font-bold text-white"
              />
            </div>

            <div className="mt-2 -mx-1">
              <Sparkline data={btc.history} color={color} width={236} height={56} className="w-full" />
            </div>

            <div className="mt-1 flex items-center justify-between text-[10px] uppercase tracking-wide text-white/50">
              <span className="flex items-center gap-1">
                <motion.span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: btc.status === "live" ? "#22c55e" : "#f59e0b" }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                {btc.status === "live" ? "Live" : "Simulated"}
              </span>
              <span>Updated {ago}</span>
            </div>
          </motion.div>

          {/* notification mimicking the persistent ticker */}
          <motion.div
            layout
            className="mt-3 flex items-center gap-3 rounded-2xl bg-black/30 p-3 ring-1 ring-white/10"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/90">
              <Bell className="h-4 w-4 text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-white">BTC Status Ticker</div>
              <div className="truncate text-[11px] text-white/60">
                {formatUsd(btc.price)} · {formatChange(btc.change24h)} today
              </div>
            </div>
          </motion.div>

          <div className="mt-auto flex flex-col items-center gap-3 text-white/60">
            <div className="text-[11px]">Refreshes every 15s</div>
            <div className="h-1 w-28 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
