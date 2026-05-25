/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from "react";

export type PriceStatus = "loading" | "live" | "simulated" | "error";
export type Direction = "up" | "down" | "flat";

export interface BitcoinState {
  price: number | null;
  change24h: number | null;
  history: number[];
  lastUpdated: number | null;
  direction: Direction;
  status: PriceStatus;
  tick: number;
}

const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true";

const MAX_HISTORY = 48;
const SIM_SEED = 67250;

interface Fetched {
  price: number;
  change24h: number;
}

async function fetchLivePrice(signal: AbortSignal): Promise<Fetched> {
  const res = await fetch(COINGECKO_URL, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const price = data?.bitcoin?.usd;
  const change24h = data?.bitcoin?.usd_24h_change ?? 0;
  if (typeof price !== "number") throw new Error("Malformed response");
  return { price, change24h };
}

/**
 * Polls the live BTC/USD price on a fixed interval (default 15s).
 * Falls back to a deterministic-ish random walk when the network is
 * unavailable so the ticker keeps moving in offline demos.
 */
export function useBitcoinPrice(intervalMs = 15000) {
  const [state, setState] = useState<BitcoinState>({
    price: null,
    change24h: null,
    history: [],
    lastUpdated: null,
    direction: "flat",
    status: "loading",
    tick: 0,
  });

  const prevPrice = useRef<number | null>(null);
  const simPrice = useRef<number>(SIM_SEED);
  const simChange = useRef<number>(1.2);

  const push = useCallback((price: number, change24h: number, status: PriceStatus) => {
    setState((s) => {
      const prev = prevPrice.current;
      const direction: Direction =
        prev == null || price === prev ? "flat" : price > prev ? "up" : "down";
      prevPrice.current = price;
      const history = [...s.history, price].slice(-MAX_HISTORY);
      return {
        price,
        change24h,
        history,
        lastUpdated: Date.now(),
        direction,
        status,
        tick: s.tick + 1,
      };
    });
  }, []);

  const stepSimulated = useCallback(() => {
    const drift = (Math.random() - 0.48) * 140;
    simPrice.current = Math.max(1000, simPrice.current + drift);
    simChange.current = Math.max(-9, Math.min(9, simChange.current + (Math.random() - 0.5) * 0.4));
    return { price: simPrice.current, change24h: simChange.current };
  }, []);

  const refresh = useCallback(
    async (signal: AbortSignal) => {
      try {
        const { price, change24h } = await fetchLivePrice(signal);
        simPrice.current = price;
        simChange.current = change24h;
        push(price, change24h, "live");
      } catch (err) {
        if (signal.aborted) return;
        const { price, change24h } = stepSimulated();
        push(price, change24h, "simulated");
      }
    },
    [push, stepSimulated],
  );

  useEffect(() => {
    const controller = new AbortController();
    refresh(controller.signal);
    const id = window.setInterval(() => refresh(controller.signal), intervalMs);
    return () => {
      controller.abort();
      window.clearInterval(id);
    };
  }, [intervalMs, refresh]);

  return state;
}

export function formatUsd(value: number | null, opts: { compact?: boolean } = {}): string {
  if (value == null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: opts.compact ? 0 : 2,
    maximumFractionDigits: opts.compact ? 0 : 2,
  }).format(value);
}

export function formatChange(value: number | null): string {
  if (value == null) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}
