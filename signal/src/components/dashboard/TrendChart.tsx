import { useState } from 'react';
import { motion } from 'motion/react';
import { mockAnalysesHistory } from '@/src/data/mockDashboardData';

// Build data points from mock analyses (oldest first)
const analyses = [...mockAnalysesHistory].reverse();
const dataPoints = analyses.map((a, i) => ({
  label: a.title,
  percentile: a.percentile,
  date: a.date,
  niche: a.niche,
  index: i,
}));

const nicheAvg = 50; // mock niche average percentile
const bestIdx = dataPoints.reduce((best, p, i) => (p.percentile > dataPoints[best].percentile ? i : best), 0);
const worstIdx = dataPoints.reduce((worst, p, i) => (p.percentile < dataPoints[worst].percentile ? i : worst), 0);

// Chart dimensions
const W = 600;
const H = 80;
const PX = 28;
const PY = 10;
const chartW = W - PX * 2;
const chartH = H - PY * 2;

function toX(i: number) { return PX + (i / (dataPoints.length - 1)) * chartW; }
function toY(p: number) { return PY + chartH - (p / 100) * chartH; }

function buildPath(points: readonly { readonly percentile: number }[]) {
  if (points.length < 2) return '';
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(p.percentile).toFixed(1)}`).join(' ');
}

function buildAreaPath(points: readonly { readonly percentile: number }[]) {
  const line = buildPath(points);
  if (!line) return '';
  return `${line} L${toX(points.length - 1).toFixed(1)},${(H - PY).toFixed(1)} L${PX},${(H - PY).toFixed(1)} Z`;
}

export function TrendChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const linePath = buildPath(dataPoints);
  const areaPath = buildAreaPath(dataPoints);
  const nicheY = toY(nicheAvg);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-card rounded-xl border border-ink/10 shadow-sm p-3"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-semibold text-ink">Performance Trend</h2>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded-full" style={{ background: '#A855F7' }} />
            <span className="text-ink-light">Your avg</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded-full" style={{ borderTop: '1.5px dashed #6366F1' }} />
            <span className="text-ink-light">Niche avg</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-dark" />
            <span className="text-ink-light">Best</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-dark" />
            <span className="text-ink-light">Worst</span>
          </span>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: 'auto', maxHeight: 120 }}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Benchmark zones */}
          <rect x={PX} y={toY(100)} width={chartW} height={toY(75) - toY(100)} fill="#10B981" opacity="0.04" rx="2" />
          <rect x={PX} y={toY(75)} width={chartW} height={toY(25) - toY(75)} fill="#F59E0B" opacity="0.03" rx="2" />
          <rect x={PX} y={toY(25)} width={chartW} height={toY(0) - toY(25)} fill="#EF4444" opacity="0.04" rx="2" />

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((v) => {
            const isBenchmark = v === 25 || v === 75;
            return (
              <g key={v}>
                <line x1={PX} y1={toY(v)} x2={W - PX} y2={toY(v)} stroke={v === 75 ? '#10B981' : v === 25 ? '#EF4444' : '#E2E8F0'} strokeWidth={isBenchmark ? '1' : '0.5'} opacity={isBenchmark ? 0.3 : 1} />
                <text x={PX - 6} y={toY(v) + 3} textAnchor="end" fill="#94A3B8" fontSize="9">{v}</text>
              </g>
            );
          })}

          {/* Benchmark labels */}
          <text x={W - PX + 4} y={toY(75) + 4} fill="#10B981" fontSize="9" fontWeight="600">Top 25%</text>
          <text x={W - PX + 4} y={toY(25) + 4} fill="#EF4444" fontSize="9" fontWeight="600">Low 25%</text>

          {/* Niche average dashed line */}
          <line x1={PX} y1={nicheY} x2={W - PX} y2={nicheY} stroke="#6366F1" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" />
          <text x={W - PX + 4} y={nicheY + 3} fill="#6366F1" fontSize="9" fontWeight="500">Niche avg</text>

          {/* Area fill */}
          <motion.path
            d={areaPath}
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* Line */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="#A855F7"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* Data points */}
          {dataPoints.map((p, i) => {
            const cx = toX(i);
            const cy = toY(p.percentile);
            const isBest = i === bestIdx;
            const isWorst = i === worstIdx;
            const isHovered = hoveredIdx === i;
            const color = isBest ? '#10B981' : isWorst ? '#EF4444' : '#A855F7';
            const r = isBest || isWorst ? 5 : isHovered ? 4 : 3;

            return (
              <g key={i}>
                {/* Hit area for hover */}
                <rect
                  x={cx - 20}
                  y={PY}
                  width={40}
                  height={chartH}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIdx(i)}
                  className="cursor-pointer"
                />

                {/* Vertical line on hover */}
                {isHovered && (
                  <line x1={cx} y1={PY} x2={cx} y2={H - PY} stroke="#A855F7" strokeWidth="0.5" opacity="0.3" />
                )}

                {/* Outer glow for best/worst */}
                {(isBest || isWorst) && (
                  <circle cx={cx} cy={cy} r={8} fill={color} opacity="0.12" />
                )}

                {/* Point */}
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="white"
                  stroke={color}
                  strokeWidth={2}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                />

                {/* Best/worst label */}
                {isBest && !isHovered && (
                  <text x={cx} y={cy - 10} textAnchor="middle" fill="#10B981" fontSize="7" fontWeight="bold">BEST</text>
                )}
                {isWorst && !isHovered && (
                  <text x={cx} y={cy + 14} textAnchor="middle" fill="#EF4444" fontSize="7" fontWeight="bold">WORST</text>
                )}

                {/* Hover tooltip */}
                {isHovered && (
                  <g>
                    <rect
                      x={Math.min(cx - 55, W - PX - 115)}
                      y={Math.max(cy - 38, PY)}
                      width={110}
                      height={36}
                      rx={8}
                      fill="#1A1A1A"
                      opacity="0.95"
                    />
                    <text
                      x={Math.min(cx, W - PX - 60)}
                      y={Math.max(cy - 24, PY + 12)}
                      textAnchor="middle"
                      fill="white"
                      fontSize="8"
                      fontWeight="600"
                    >
                      {p.label.length > 22 ? p.label.slice(0, 22) + '...' : p.label}
                    </text>
                    <text
                      x={Math.min(cx, W - PX - 60)}
                      y={Math.max(cy - 12, PY + 24)}
                      textAnchor="middle"
                      fill="#A78BFA"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      Top {100 - p.percentile}% · {p.date}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Gradient def */}
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.01" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}
