import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  ScanFace,
  Hand,
  CalendarHeart,
  Compass,
  Briefcase,
  History,
  Trash2,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import type { FullAnalysisReport } from '../engines/types';

interface HomeScreenProps {
  onStart: () => void;
  history: FullAnalysisReport[];
  onOpenReport: (report: FullAnalysisReport) => void;
  onDeleteReport: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStart,
  history,
  onOpenReport,
  onDeleteReport,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-12 items-start">
      {/* Left Column (Mobile full, Desktop 5 cols): Hero + History */}
      <div className="lg:col-span-5 space-y-4">
        <div className="relative overflow-hidden rounded-[32px] bg-slate-950 p-6 md:p-7 text-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.45)]">
          <div className="pointer-events-none absolute -top-16 -right-12 w-48 h-48 rounded-full bg-violet-600/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-12 w-48 h-48 rounded-full bg-sky-500/30 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold text-lime-300 mb-3.5">
              <Zap className="w-3.5 h-3.5 fill-lime-300" />
              <span>5 PILAR AI • MULTI-DEVICE</span>
            </div>

            <h1 className="font-display text-[28px] md:text-[32px] font-bold tracking-tight leading-[1.12] mb-3">
              Unlock potensi unik,{' '}
              <span className="bg-gradient-to-r from-lime-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
                skill &amp; karier
              </span>{' '}
              masa depan anak.
            </h1>

            <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-5">
              Nyaman dipakai di <strong>HP, Tablet, maupun Laptop</strong> — kenali karakter, gaya belajar VAK,{' '}
              <strong className="text-white">tantangan skill 30 hari</strong>, hingga{' '}
              <strong className="text-white">eksplorasi arah profesi</strong> anak Anda.
            </p>

            <button
              onClick={onStart}
              className="w-full flex items-center justify-between rounded-[20px] bg-lime-300 hover:bg-lime-200 active:scale-[0.98] text-slate-950 font-extrabold py-3.5 px-5 shadow-[0_10px_25px_-5px_rgba(190,242,100,0.45)] transition cursor-pointer"
            >
              <span className="text-sm">Mulai Petakan Sekarang</span>
              <span className="w-7 h-7 rounded-full bg-slate-950 text-lime-300 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>

            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white/5 border border-white/10 px-3 py-2 text-[11px] text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Foto wajah &amp; telapak tangan diproses <strong className="text-white">100% lokal di perangkat Anda</strong> — nol upload server.
              </span>
            </div>
          </div>
        </div>

        {/* Local History */}
        {history.length > 0 && (
          <div className="bento-card rounded-[28px] p-4 md:p-5 space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <History className="w-4 h-4 text-slate-500" />
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-600">
                  Tersimpan di Perangkat ({history.length})
                </h2>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            </div>
            <div className="space-y-2">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/70 hover:border-violet-300 transition"
                >
                  <button
                    onClick={() => onOpenReport(item)}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <p className="font-display text-sm font-bold text-slate-950">
                      {item.input.nickname || item.input.fullName}
                      <span className="ml-2 text-[11px] font-semibold text-slate-400">
                        {item.numerology.ageYears} thn
                      </span>
                    </p>
                    <p className="text-[11px] font-bold text-violet-600">
                      {item.primaryArchetype.title} • {item.skillCareerPlan.hybridCareer.title}
                    </p>
                  </button>
                  <button
                    onClick={() => onDeleteReport(item.id)}
                    className="p-2 text-slate-400 hover:text-rose-500 rounded-xl transition cursor-pointer"
                    aria-label="Hapus riwayat"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column (Mobile full, Desktop 7 cols): Bento Feature Grid */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-xs md:text-sm font-bold uppercase tracking-wider text-slate-500">
            Inside The Map
          </h2>
          <span className="text-[11px] md:text-xs font-bold text-violet-600">
            5 Pilar + Skill Quest &amp; Future Career
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
          <div className="bento-card rounded-[24px] p-4 md:p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center">
              <ScanFace className="w-5 h-5" />
            </div>
            <p className="font-display text-xs md:text-sm font-bold text-slate-950 leading-snug">
              AI Bentuk Wajah Lokal
            </p>
            <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed">
              Deteksi 468 landmark wajah langsung di browser HP/Laptop + fallback pilih manual.
            </p>
          </div>

          <div className="bento-card rounded-[24px] p-4 md:p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center">
              <Hand className="w-5 h-5" />
            </div>
            <p className="font-display text-xs md:text-sm font-bold text-slate-950 leading-snug">
              AI Analisa Telapak Tangan
            </p>
            <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed">
              Deteksi 21 titik telapak &amp; jari (Bumi, Udara, Api, Air) cukup lewat pose High-Five.
            </p>
          </div>

          <div className="col-span-2 bento-card rounded-[24px] p-4 md:p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <CalendarHeart className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display text-xs md:text-sm font-bold text-slate-950">
                Tanggal Lahir, Nama Lengkap &amp; Nama Panggilan
              </p>
              <p className="text-[11px] md:text-xs text-slate-500 mt-0.5 leading-relaxed">
                Menghitung Life Path, Expression, <strong>Harmony Score %</strong> keselarasan nama, serta menyesuaikan seluruh saran dengan fase usia anak.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-emerald-50 to-lime-100/80 border border-emerald-200/80 p-4 md:p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <p className="font-display text-xs md:text-sm font-bold text-emerald-950 leading-snug">
              Skill Quest 30 Hari
            </p>
            <p className="text-[11px] md:text-xs text-emerald-800/80 leading-relaxed">
              4 core skill, balancing skill, roadmap per usia &amp; papan misi mingguan siap cetak.
            </p>
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-violet-50 to-fuchsia-100/80 border border-violet-200/80 p-4 md:p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-violet-600 text-white flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <p className="font-display text-xs md:text-sm font-bold text-violet-950 leading-snug">
              Future Career Match
            </p>
            <p className="text-[11px] md:text-xs text-violet-800/80 leading-relaxed">
              Top 5 arah profesi + Profesi Hibrida, ekskul pendukung &amp; laporan PDF ilustrasi anak.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
