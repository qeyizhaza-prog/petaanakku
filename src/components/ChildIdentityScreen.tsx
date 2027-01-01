import React from 'react';
import { ArrowLeft, ArrowRight, User, Calendar, Sparkles, ShieldCheck } from 'lucide-react';
import { calculateAgeAndStage } from '../engines/numerologyEngine';
import type { Gender } from '../engines/types';

interface ChildIdentityScreenProps {
  fullName: string;
  nickname: string;
  birthDate: string;
  gender: Gender;
  onChange: (patch: {
    fullName?: string;
    nickname?: string;
    birthDate?: string;
    gender?: Gender;
  }) => void;
  onBack: () => void;
  onNext: () => void;
}

export const ChildIdentityScreen: React.FC<ChildIdentityScreenProps> = ({
  fullName,
  nickname,
  birthDate,
  gender,
  onChange,
  onBack,
  onNext,
}) => {
  const canContinue =
    fullName.trim().length >= 2 &&
    nickname.trim().length >= 1 &&
    birthDate.trim().length === 10;

  const agePreview = birthDate ? calculateAgeAndStage(birthDate) : null;
  const isGirl = gender === 'perempuan';

  return (
    <div className="space-y-4 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Form Column */}
        <div className="md:col-span-7 bento-card rounded-[28px] p-5 md:p-6 space-y-4">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-violet-700 bg-violet-100 px-3 py-1 rounded-full mb-2">
              ✨ Step 1 • Profil Dasar
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
              Kenalan dulu yuk!
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Data ini dipakai buat ngitung Life Path, Harmony Score nama, dan menyesuaikan quest skill per fase usia.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Nama Lengkap Anak <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => onChange({ fullName: e.target.value })}
                placeholder="Contoh: Arka Pratama Wijaya"
                className="w-full rounded-2xl border-2 border-slate-200/80 bg-white pl-11 pr-4 py-3.5 text-sm font-semibold text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/15 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Nama Panggilan <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Sparkles className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => onChange({ nickname: e.target.value })}
                  placeholder="Contoh: Arka"
                  className="w-full rounded-2xl border-2 border-slate-200/80 bg-white pl-11 pr-4 py-3.5 text-sm font-semibold text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/15 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => onChange({ birthDate: e.target.value })}
                  className="w-full rounded-2xl border-2 border-slate-200/80 bg-white pl-11 pr-4 py-3.5 text-sm font-semibold text-slate-950 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/15 transition"
                />
              </div>
            </div>
          </div>

          {agePreview && (
            <div className="flex items-center justify-between rounded-2xl bg-slate-950 text-white px-3.5 py-2.5 text-xs md:hidden">
              <span className="text-slate-300">Fase Tumbuh Kembang</span>
              <span className="font-bold text-lime-300">
                {agePreview.ageYears} thn • {agePreview.ageStageLabel}
              </span>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Pilih Tema Kartu Laporan
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChange({ gender: 'laki-laki' })}
                className={`rounded-2xl py-3.5 px-4 text-sm font-extrabold border-2 transition active:scale-[0.98] cursor-pointer ${
                  gender === 'laki-laki'
                    ? 'bg-slate-950 text-lime-300 border-slate-950 shadow-lg shadow-slate-950/15'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                👦 Laki-laki
              </button>
              <button
                type="button"
                onClick={() => onChange({ gender: 'perempuan' })}
                className={`rounded-2xl py-3.5 px-4 text-sm font-extrabold border-2 transition active:scale-[0.98] cursor-pointer ${
                  gender === 'perempuan'
                    ? 'bg-gradient-to-r from-fuchsia-600 to-rose-500 text-white border-transparent shadow-lg shadow-rose-500/25'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                👧 Perempuan
              </button>
            </div>
          </div>
        </div>

        {/* Tablet/Desktop Live Preview Card */}
        <div className="hidden md:flex md:col-span-5 flex-col gap-4">
          <div
            className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${
              isGirl
                ? 'from-slate-950 via-fuchsia-950 to-rose-900'
                : 'from-slate-950 via-indigo-950 to-violet-950'
            } p-6 text-white shadow-xl`}
          >
            <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-fuchsia-500/30 blur-3xl" />
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-lime-300 mb-3">
              Live Preview Kartu Profil
            </p>
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 border-2 border-lime-300 flex items-center justify-center font-display text-2xl font-bold text-lime-300">
                {(nickname || fullName || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg font-bold truncate">
                  {fullName.trim() || 'Nama Lengkap Anak'}
                </p>
                <p className="text-xs text-slate-300">
                  @{((nickname || 'panggilan').trim().toLowerCase()).replace(/\s+/g, '')}
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Usia</span>
                <span className="font-bold text-white">
                  {agePreview ? `${agePreview.ageYears} tahun` : '-'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Fase Tumbuh Kembang</span>
                <span className="font-bold text-lime-300">
                  {agePreview ? agePreview.ageStageLabel : '-'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Tema Laporan</span>
                <span className="font-bold text-white">
                  {isGirl ? 'Rose / Fuchsia' : 'Obsidian / Indigo'}
                </span>
              </div>
            </div>
          </div>

          <div className="bento-card rounded-[24px] p-4 flex items-start gap-3 text-xs text-slate-600">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Seluruh data identitas, foto wajah, dan foto telapak tangan diproses <strong>100% lokal di perangkat Anda</strong> (HP, Tablet, maupun Laptop).
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-2.5 md:max-w-lg">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-white border border-slate-200/90 px-4 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Kembali</span>
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 rounded-[20px] bg-slate-950 hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-lime-300 font-extrabold py-3.5 px-5 shadow-lg shadow-slate-950/15 active:scale-[0.98] transition cursor-pointer"
        >
          <span>Lanjut Wajah &amp; Telapak Tangan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
