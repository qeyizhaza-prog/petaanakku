import React from 'react';
import type { FaceShapeType, PalmType } from '../engines/types';

/**
 * Ilustrasi Panduan Posisi Foto Wajah Anak (jelas, visual, ramah orang tua)
 */
export const FacePositionGuideIllustration: React.FC = () => (
  <div className="rounded-2xl bg-sky-50/90 border border-sky-200/80 p-3.5 space-y-2.5">
    <p className="font-display text-[11px] font-bold uppercase tracking-wider text-sky-800">
      Panduan Posisi Foto Wajah Ideal
    </p>
    <div className="grid grid-cols-3 gap-2 text-center">
      {/* Step 1: Hadap Lurus */}
      <div className="rounded-xl bg-white p-2 border border-sky-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#f0f9ff" />
          {/* Dashed oval guide */}
          <ellipse cx="40" cy="40" rx="20" ry="26" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 3" />
          {/* Cute child face centered */}
          <ellipse cx="40" cy="41" rx="15" ry="19" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Hair neat away from forehead */}
          <path d="M25 34 Q40 16 55 34 Q48 24 40 24 Q32 24 25 34Z" fill="#334155" />
          {/* Eyes & smile */}
          <circle cx="34" cy="40" r="2" fill="#0f172a" />
          <circle cx="46" cy="40" r="2" fill="#0f172a" />
          <path d="M35 48 Q40 52 45 48" fill="none" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
          {/* Check badge */}
          <circle cx="63" cy="17" r="7" fill="#10b981" />
          <path d="M60 17 L62.2 19.2 L66.5 14.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Hadap Lurus</p>
        <p className="text-[9px] text-slate-500 leading-tight">Dahi &amp; dagu terlihat penuh</p>
      </div>

      {/* Step 2: Cahaya Depan */}
      <div className="rounded-xl bg-white p-2 border border-sky-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#fefce8" />
          {/* Sun / lamp light from front */}
          <circle cx="22" cy="22" r="7" fill="#facc15" />
          <line x1="31" y1="26" x2="39" y2="32" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="32" x2="36" y2="38" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
          {/* Bright face */}
          <circle cx="49" cy="46" r="14" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="44" cy="44" r="1.8" fill="#0f172a" />
          <circle cx="54" cy="44" r="1.8" fill="#0f172a" />
          <path d="M45 50 Q49 53 53 50" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Cahaya Terang</p>
        <p className="text-[9px] text-slate-500 leading-tight">Hadap jendela / lampu</p>
      </div>

      {/* Step 3: Jarak Ideal */}
      <div className="rounded-xl bg-white p-2 border border-sky-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#f5f3ff" />
          {/* Phone */}
          <rect x="14" y="24" width="16" height="28" rx="4" fill="#0f172a" />
          <rect x="16.5" y="28" width="11" height="20" rx="1.5" fill="#38bdf8" />
          {/* Distance arrow */}
          <line x1="33" y1="38" x2="47" y2="38" stroke="#7c3aed" strokeWidth="2" strokeDasharray="2 2" />
          <text x="40" y="33" textAnchor="middle" fontSize="8" fontWeight="800" fill="#7c3aed">35cm</text>
          {/* Face side profile */}
          <circle cx="58" cy="38" r="10" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="54" cy="37" r="1.5" fill="#0f172a" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Jarak ±35 cm</p>
        <p className="text-[9px] text-slate-500 leading-tight">Sejajar mata, tidak miring</p>
      </div>
    </div>
  </div>
);

/**
 * Ilustrasi Panduan Posisi Foto Telapak Tangan Anak (Buka 5 Jari / High-Five)
 */
export const PalmPositionGuideIllustration: React.FC = () => (
  <div className="rounded-2xl bg-violet-50/90 border border-violet-200/80 p-3.5 space-y-2.5">
    <p className="font-display text-[11px] font-bold uppercase tracking-wider text-violet-900">
      Panduan Posisi Foto Telapak Tangan Ideal
    </p>
    <div className="grid grid-cols-3 gap-2 text-center">
      {/* Step 1: Buka 5 Jari */}
      <div className="rounded-xl bg-white p-2 border border-violet-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#ecfdf5" />
          {/* Open hand palm */}
          <path
            d="M27 62 L27 42 L20 35 C18 33 21 29 24 31 L29 36 L29 21 C29 18 34 18 34 21 L34 34 L37 16 C37 13 42 13 42 16 L42 34 L45 18 C45 15 50 15 50 18 L50 35 L53 24 C53 21 58 21 58 24 L56 44 C56 54 50 62 41 62 Z"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Palm crease lines */}
          <path d="M32 45 Q42 42 52 46" fill="none" stroke="#c2410c" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M34 51 Q43 49 50 53" fill="none" stroke="#c2410c" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="63" cy="17" r="7" fill="#10b981" />
          <path d="M60 17 L62.2 19.2 L66.5 14.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Buka 5 Jari</p>
        <p className="text-[9px] text-slate-500 leading-tight">Seperti pose High-Five</p>
      </div>

      {/* Step 2: Jarak 25cm */}
      <div className="rounded-xl bg-white p-2 border border-violet-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#f5f3ff" />
          <rect x="13" y="23" width="14" height="32" rx="3.5" fill="#0f172a" />
          <circle cx="20" cy="31" r="2.5" fill="#38bdf8" />
          <line x1="30" y1="39" x2="48" y2="39" stroke="#7c3aed" strokeWidth="2" />
          <text x="39" y="34" textAnchor="middle" fontSize="8" fontWeight="800" fill="#7c3aed">25cm</text>
          <rect x="52" y="25" width="14" height="28" rx="5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Jarak ±25 cm</p>
        <p className="text-[9px] text-slate-500 leading-tight">Pergelangan s/d ujung jari</p>
      </div>

      {/* Step 3: Latar Polos */}
      <div className="rounded-xl bg-white p-2 border border-violet-100 flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 80" className="w-14 h-14">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#fefce8" />
          <circle cx="21" cy="22" r="6" fill="#facc15" />
          <line x1="29" y1="26" x2="38" y2="33" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
          <rect x="34" y="18" width="32" height="44" rx="8" fill="#1e293b" />
          <rect x="42" y="28" width="16" height="24" rx="6" fill="#fed7aa" />
        </svg>
        <p className="text-[10px] font-bold text-slate-800 leading-tight">Latar Polos</p>
        <p className="text-[9px] text-slate-500 leading-tight">Cahaya cukup &amp; rata</p>
      </div>
    </div>
  </div>
);

/**
 * Ikon Ilustrasi Bentuk Wajah (agar orang tua mudah membedakan 5 tipe bentuk wajah)
 */
export const FaceShapeIcon: React.FC<{ shape: FaceShapeType; active?: boolean }> = ({
  shape,
  active,
}) => {
  const stroke = active ? '#bef264' : '#6366f1';
  const fill = active ? 'rgba(190,242,100,0.16)' : '#eef2ff';

  return (
    <svg viewBox="0 0 40 44" className="w-8 h-9 shrink-0">
      {shape === 'oval' && (
        <ellipse cx="20" cy="22" rx="12" ry="16" fill={fill} stroke={stroke} strokeWidth="2.2" />
      )}
      {shape === 'bulat' && (
        <circle cx="20" cy="22" r="14" fill={fill} stroke={stroke} strokeWidth="2.2" />
      )}
      {shape === 'kotak' && (
        <rect x="7" y="8" width="26" height="28" rx="5" fill={fill} stroke={stroke} strokeWidth="2.2" />
      )}
      {shape === 'hati' && (
        <path
          d="M8 17 C8 9, 18 7, 20 12 C22 7, 32 9, 32 17 C32 26, 23 34, 20 37 C17 34, 8 26, 8 17 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {shape === 'persegi_panjang' && (
        <rect x="10" y="5" width="20" height="34" rx="6" fill={fill} stroke={stroke} strokeWidth="2.2" />
      )}
      {/* Cute minimal eyes */}
      <circle cx="15.5" cy="20" r="1.4" fill={stroke} />
      <circle cx="24.5" cy="20" r="1.4" fill={stroke} />
      <path d="M16.5 26 Q20 29 23.5 26" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Ilustrasi 4 Tipe Bentuk Telapak Tangan (Bumi, Udara, Api, Air)
 */
export const PalmTypeIcon: React.FC<{
  palmType: PalmType;
  active?: boolean;
}> = ({ palmType, active }) => {
  const stroke = active ? '#bef264' : '#7c3aed';
  const fill = active ? 'rgba(190,242,100,0.16)' : '#f5f3ff';

  // Palm & finger proportions matching the 4 elements
  const isLongPalm = palmType === 'api' || palmType === 'air';
  const isLongFinger = palmType === 'udara' || palmType === 'air';

  const palmY = isLongPalm ? 22 : 25;
  const palmH = isLongPalm ? 20 : 17;
  const palmW = isLongPalm ? 18 : 22;
  const palmX = (48 - palmW) / 2;
  const fingerTop = isLongFinger ? 6 : 12;

  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0">
      <rect x="2" y="2" width="44" height="44" rx="12" fill={active ? 'rgba(255,255,255,0.08)' : '#faf5ff'} />
      {/* 4 Fingers */}
      <line x1={palmX + 3} y1={palmY} x2={palmX + 3} y2={fingerTop + 3} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      <line x1={palmX + palmW * 0.37} y1={palmY} x2={palmX + palmW * 0.37} y2={fingerTop} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      <line x1={palmX + palmW * 0.65} y1={palmY} x2={palmX + palmW * 0.65} y2={fingerTop + 1.5} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      <line x1={palmX + palmW - 2.5} y1={palmY + 1} x2={palmX + palmW - 2.5} y2={fingerTop + 5.5} stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
      {/* Thumb */}
      <line x1={palmX} y1={palmY + 11} x2={palmX - 5} y2={palmY + 5} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      {/* Palm */}
      <rect
        x={palmX}
        y={palmY}
        width={palmW}
        height={palmH}
        rx="5"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
      />
    </svg>
  );
};
