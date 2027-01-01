import React from 'react';
import type { DimensionScores } from '../engines/types';

interface RadarChartProps {
  scores: DimensionScores;
  accentColor?: string;
}

const AXES: Array<{ key: keyof DimensionScores; shortLabel: string }> = [
  { key: 'analitis', shortLabel: 'Analitis' },
  { key: 'kreativitas', shortLabel: 'Kreatif' },
  { key: 'kepemimpinan', shortLabel: 'Leader' },
  { key: 'sosial', shortLabel: 'Sosial' },
  { key: 'ketelitian', shortLabel: 'Teliti' },
];

export const RadarChart: React.FC<RadarChartProps> = ({
  scores,
  accentColor = '#7c3aed',
}) => {
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 94;
  const levels = [25, 50, 75, 100];

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / AXES.length - Math.PI / 2;
    const r = (value / 100) * maxRadius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const dataPoints = AXES.map((axis, i) => getPoint(i, scores[axis.key]));
  const polygonPoints = dataPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[290px] h-auto overflow-visible"
        role="img"
        aria-label="Grafik Radar 5 Dimensi Potensi Anak"
      >
        <defs>
          <radialGradient id="radarFill" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.12" />
          </radialGradient>
        </defs>

        {/* Grid polygons */}
        {levels.map((lvl) => {
          const pts = AXES.map((_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill={lvl === 100 ? '#f8fafc' : 'none'}
              stroke="#e2e8f0"
              strokeWidth={lvl === 100 ? 1.5 : 1}
              strokeDasharray={lvl === 100 ? undefined : '3 3'}
            />
          );
        })}

        {/* Axis lines */}
        {AXES.map((axis, i) => {
          const outer = getPoint(i, 100);
          return (
            <line
              key={axis.key}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="#e2e8f0"
              strokeWidth={1}
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPoints}
          fill="url(#radarFill)"
          stroke={accentColor}
          strokeWidth={2.75}
          strokeLinejoin="round"
        />

        {/* Vertices */}
        {dataPoints.map((p, i) => (
          <g key={AXES[i].key}>
            <circle cx={p.x} cy={p.y} r={7.5} fill={accentColor} fillOpacity={0.18} />
            <circle
              cx={p.x}
              cy={p.y}
              r={4.2}
              fill="#ffffff"
              stroke={accentColor}
              strokeWidth={2.5}
            />
          </g>
        ))}

        {/* Labels */}
        {AXES.map((axis, i) => {
          const labelPt = getPoint(i, 124);
          const scoreVal = scores[axis.key];
          return (
            <g key={`lbl-${axis.key}`}>
              <text
                x={labelPt.x}
                y={labelPt.y - 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0f172a"
              >
                {axis.shortLabel}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 11}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill={accentColor}
              >
                {scoreVal}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
