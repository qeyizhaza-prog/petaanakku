import React, { useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckSquare,
  Compass,
  Download,
  FileText,
  Flame,
  GraduationCap,
  HeartHandshake,
  Home,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Square,
  Target,
  Zap,
} from 'lucide-react';
import { DIMENSION_LABELS } from '../engines/skillCareerEngine';
import type { AgeStage, FullAnalysisReport } from '../engines/types';
import { RadarChart } from './RadarChart';

interface ReportScreenProps {
  report: FullAnalysisReport;
  onReset: () => void;
  onHome: () => void;
}

type ReportTab = 'ringkasan' | 'skill' | 'profesi' | 'panduan';

export const ReportScreen: React.FC<ReportScreenProps> = ({
  report,
  onReset,
  onHome,
}) => {
  const [activeTab, setActiveTab] = useState<ReportTab>('ringkasan');
  const [selectedRoadmapStage, setSelectedRoadmapStage] = useState<AgeStage>(
    report.numerology.ageStage
  );
  const [completedWeeks, setCompletedWeeks] = useState<number[]>([]);
  const [exportingPng, setExportingPng] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<{
    message: string;
    blobUrl?: string;
    filename?: string;
    isError?: boolean;
  } | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const isGirl = report.input.gender === 'perempuan';
  const accentHex = isGirl ? '#db2777' : '#7c3aed';
  const heroBg = isGirl
    ? 'from-slate-950 via-fuchsia-950 to-rose-900'
    : 'from-slate-950 via-indigo-950 to-violet-950';

  const toggleWeek = (week: number) => {
    setCompletedWeeks((prev) =>
      prev.includes(week) ? prev.filter((w) => w !== week) : [...prev, week]
    );
  };

  const activeRoadmap =
    report.skillCareerPlan.allAgeRoadmaps.find(
      (r) => r.stage === selectedRoadmapStage
    ) ?? report.skillCareerPlan.currentAgeRoadmap;

  const handleDownloadPng = async () => {
    setExportingPng(true);
    setDownloadFeedback(null);
    try {
      const [{ generateProfileCardPngBlob }, { saveOrShareBlob }] =
        await Promise.all([
          import('../utils/cardImageGenerator'),
          import('../utils/mobileDownload'),
        ]);
      const blob = await generateProfileCardPngBlob(report);
      const filename = `Peta-Anakku-${(report.input.nickname || 'Profil').replace(/\s+/g, '-')}.png`;
      const result = await saveOrShareBlob(blob, filename, 'image/png');
      setDownloadFeedback({
        message:
          result.method === 'share'
            ? 'Menu Bagikan / Simpan dibuka!'
            : 'Kartu PNG siap! Jika belum otomatis terunduh di HP, tap tombol di bawah:',
        blobUrl: result.blobUrl,
        filename: result.filename,
      });
    } catch (err) {
      setDownloadFeedback({
        message: `Gagal membuat PNG: ${err instanceof Error ? err.message : 'Coba lagi ya.'}`,
        isError: true,
      });
    } finally {
      setExportingPng(false);
    }
  };

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    setDownloadFeedback(null);
    try {
      const [{ generateColorfulChildReportPdfBlob }, { saveOrShareBlob }] =
        await Promise.all([
          import('../utils/pdfReportGenerator'),
          import('../utils/mobileDownload'),
        ]);
      const { blob, filename } = await generateColorfulChildReportPdfBlob(report);
      const result = await saveOrShareBlob(blob, filename, 'application/pdf');
      setDownloadFeedback({
        message:
          result.method === 'share'
            ? 'Menu Bagikan / Simpan PDF dibuka!'
            : 'Laporan PDF siap! Jika belum otomatis terunduh di HP, tap tombol di bawah:',
        blobUrl: result.blobUrl,
        filename: result.filename,
      });
    } catch (err) {
      setDownloadFeedback({
        message: `Gagal membuat PDF: ${err instanceof Error ? err.message : 'Coba lagi ya.'}`,
        isError: true,
      });
    } finally {
      setExportingPdf(false);
    }
  };

  const questProgress = Math.round((completedWeeks.length / 4) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-12 items-start">
      {/* LEFT STICKY COLUMN (Mobile full, Desktop 5 cols): Wrapped Profile Card + Export */}
      <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
        {/* Shareable Gen-Z Wrapped Profile Card */}
        <div
          ref={cardRef}
          className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_50px_-18px_rgba(15,23,42,0.22)] border border-white"
        >
        {/* Dark Neon Wrapped Header */}
        <div className={`relative overflow-hidden bg-gradient-to-br ${heroBg} p-5 text-white`}>
          <div className="pointer-events-none absolute -top-12 -right-10 w-40 h-40 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-lime-400/20 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3.5">
              {report.input.photoDataUrl ? (
                <img
                  src={report.input.photoDataUrl}
                  alt={report.input.nickname}
                  className="w-16 h-16 rounded-[22px] object-cover border-2 border-lime-300 shadow-lg shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-[22px] bg-white/15 border-2 border-lime-300/80 flex items-center justify-center font-display text-2xl font-bold text-lime-300 shrink-0">
                  {(report.input.nickname || report.input.fullName)
                    .charAt(0)
                    .toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 rounded-full bg-lime-300 text-slate-950 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                  <Zap className="w-3 h-3 fill-slate-950" />
                  <span>{report.numerology.ageStageLabel}</span>
                </div>
                <h2 className="font-display text-lg font-bold leading-tight truncate">
                  {report.input.fullName}
                </h2>
                <p className="text-xs text-slate-300">
                  @{report.input.nickname.toLowerCase().replace(/\s+/g, '')} •{' '}
                  {report.numerology.ageYears} thn
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[22px] bg-white/10 backdrop-blur-md border border-white/15 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] uppercase tracking-widest text-lime-300 font-extrabold">
                  Main Character Vibe
                </p>
                <span className="text-[10px] font-bold bg-white/15 px-2 py-0.5 rounded-full text-white">
                  Harmony {report.numerology.harmonyScore}%
                </span>
              </div>
              <p className="font-display text-xl font-bold mt-0.5">
                {report.primaryArchetype.title}
              </p>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                {report.primaryArchetype.description}
              </p>
              <p className="text-[11px] text-slate-300 mt-2">
                Sidekick Vibe:{' '}
                <strong className="text-white">{report.secondaryArchetype.title}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Radar & Bento Quick Stats */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
              5D Power Radar
            </h3>
            <span className="text-[11px] font-extrabold text-violet-700 bg-violet-100 px-2.5 py-0.5 rounded-full">
              {report.parentingGuide.learningStyle.toUpperCase()} LEARNER
            </span>
          </div>

          <RadarChart scores={report.dimensions} accentColor={accentHex} />

          {/* Mini Bento Highlights */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-slate-950 text-white p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-lime-300">
                Top Hybrid Career
              </p>
              <p className="font-display text-xs font-bold mt-1 leading-snug">
                {report.skillCareerPlan.hybridCareer.title}
              </p>
            </div>
            <div className="rounded-2xl bg-violet-50 border border-violet-200/80 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                Priority Skill
              </p>
              <p className="font-display text-xs font-bold text-slate-950 mt-1 leading-snug">
                {report.skillCareerPlan.coreSkills[0]?.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Share / Export Pills */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={exportingPng}
          onClick={handleDownloadPng}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-slate-950 hover:bg-slate-800 text-lime-300 text-xs font-extrabold py-3.5 px-3 shadow-md active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
        >
          {exportingPng ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>Save Card (PNG)</span>
        </button>
        <button
          type="button"
          disabled={exportingPdf}
          onClick={handleDownloadPdf}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-white text-xs font-extrabold py-3.5 px-3 shadow-md shadow-violet-500/20 active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
        >
          {exportingPdf ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <FileText className="w-4 h-4" />
          )}
          <span>Full Report (PDF)</span>
        </button>
      </div>

      {downloadFeedback && (
        <div
          className={`rounded-2xl p-3 text-xs space-y-2 border ${
            downloadFeedback.isError
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <p className="font-semibold">{downloadFeedback.message}</p>
          {downloadFeedback.blobUrl && downloadFeedback.filename && (
            <div className="flex flex-wrap gap-2">
              <a
                href={downloadFeedback.blobUrl}
                download={downloadFeedback.filename}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 text-lime-300 font-extrabold px-3 py-1.5 text-[11px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Buka / Simpan {downloadFeedback.filename.endsWith('.pdf') ? 'PDF' : 'PNG'}</span>
              </a>
            </div>
          )}
        </div>
      )}
      </div>

      {/* RIGHT COLUMN (Mobile full, Desktop 7 cols): Interactive Tabs + Bento Details */}
      <div className="lg:col-span-7 space-y-4">
      {/* Segmented Pill Tabs */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {(
          [
            { id: 'ringkasan', label: '5 Pilar', icon: Award },
            { id: 'skill', label: 'Skill Quest', icon: Compass },
            { id: 'profesi', label: 'Arah Profesi', icon: Briefcase },
            { id: 'panduan', label: 'Ortu Guide', icon: HeartHandshake },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-extrabold transition active:scale-[0.97] cursor-pointer border ${
                active
                  ? 'bg-slate-950 text-lime-300 border-slate-950 shadow-sm'
                  : 'bg-white/90 text-slate-600 border-white hover:text-slate-950'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 5 PILAR */}
      {activeTab === 'ringkasan' && (
        <div className="bento-card rounded-[28px] p-5 space-y-3">
          <h3 className="font-display text-sm font-bold text-slate-950">
            Breakdown 5 Pilar Analisa
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3.5 rounded-2xl bg-sky-50/90 border border-sky-200/70">
              <p className="font-display font-bold text-sky-950">
                1. Bentuk Wajah • {report.faceShapeInsight.label}
              </p>
              <p className="text-slate-600 mt-0.5">{report.faceShapeInsight.traits}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-violet-50/90 border border-violet-200/70">
              <p className="font-display font-bold text-violet-950">
                2. Telapak Tangan • {report.palmInsight.label}
              </p>
              <p className="text-slate-600 mt-0.5">{report.palmInsight.traits}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200/70">
              <p className="font-display font-bold text-amber-950">
                3. Life Path {report.numerology.lifePathNumber} • {report.numerology.lifePathTitle}
              </p>
              <p className="text-slate-600 mt-0.5">{report.numerology.lifePathSummary}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-fuchsia-50/90 border border-fuchsia-200/70">
              <p className="font-display font-bold text-fuchsia-950">
                4. Expression {report.numerology.expressionNumber} • {report.numerology.expressionTitle}
              </p>
              <p className="text-slate-600 mt-0.5">{report.numerology.expressionSummary}</p>
            </div>
            <div className="md:col-span-2 p-4 rounded-2xl bg-slate-950 text-white space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-display font-bold text-lime-300">
                  5. Name Harmony Score
                </p>
                <span className="font-display text-base font-bold text-lime-300">
                  {report.numerology.harmonyScore}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lime-300 to-emerald-400"
                  style={{ width: `${report.numerology.harmonyScore}%` }}
                />
              </div>
              <p className="text-slate-300 text-[11px]">
                <strong className="text-white">{report.numerology.harmonyLabel}</strong> —{' '}
                {report.numerology.dailyPersonaSummary}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SKILL QUEST */}
      {activeTab === 'skill' && (
        <div className="space-y-4">
          {/* Core & Balancing Skills */}
          <div className="bento-card rounded-[28px] p-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-950">
                  Prioritas Skill untuk Diasah
                </h3>
                <p className="text-[11px] text-slate-500">
                  {DIMENSION_LABELS[report.skillCareerPlan.primaryDimension]} ×{' '}
                  {DIMENSION_LABELS[report.skillCareerPlan.secondaryDimension]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {report.skillCareerPlan.coreSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-xs font-bold text-slate-950">
                      {skill.name}
                    </p>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 shrink-0">
                      {skill.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{skill.why}</p>
                </div>
              ))}
            </div>

            <div className="pt-1 space-y-2">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700">
                ⚖️ Balancing Skill ({DIMENSION_LABELS[report.skillCareerPlan.lowestDimension]})
              </p>
              {report.skillCareerPlan.balancingSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200/80"
                >
                  <p className="font-display text-xs font-bold text-amber-950">{skill.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{skill.why}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Age-Based Skill Roadmap */}
          <div className="bento-card rounded-[28px] p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-950">
              Roadmap Latihan per Fase Usia
            </h3>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {report.skillCareerPlan.allAgeRoadmaps.map((phase) => {
                const isSelected = phase.stage === selectedRoadmapStage;
                const isCurrent = phase.stage === report.numerology.ageStage;
                return (
                  <button
                    key={phase.stage}
                    type="button"
                    onClick={() => setSelectedRoadmapStage(phase.stage)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-extrabold border transition cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 text-lime-300 border-slate-950'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300'
                    }`}
                  >
                    {phase.stageLabel} {isCurrent ? '★' : ''}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-2.5">
              <p className="font-display text-xs font-bold text-violet-700">
                🎯 Fokus: {activeRoadmap.focusTitle}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                {activeRoadmap.activities.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
              <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                <strong>Peran Ortu:</strong> {activeRoadmap.parentRole}
              </p>
            </div>
          </div>

          {/* 30-Day Skill Quest */}
          <div className="bento-card rounded-[28px] p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-400" />
                <h3 className="font-display text-sm font-bold text-slate-950">
                  30-Day Skill Quest
                </h3>
              </div>
              <span className="font-display text-xs font-bold text-slate-950 bg-lime-300 px-2.5 py-0.5 rounded-full">
                {completedWeeks.length}/4 Clear
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime-400 via-emerald-500 to-sky-500 transition-all duration-300"
                style={{ width: `${questProgress}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {report.skillCareerPlan.thirtyDayChallenge.map((c) => {
                const done = completedWeeks.includes(c.week);
                return (
                  <button
                    key={c.week}
                    type="button"
                    onClick={() => toggleWeek(c.week)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl border-2 transition active:scale-[0.99] cursor-pointer ${
                      done
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white border-slate-200/80 hover:border-violet-300'
                    }`}
                  >
                    {done ? (
                      <CheckSquare className="w-5 h-5 text-lime-300 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p
                        className={`font-display text-xs font-bold ${
                          done ? 'line-through text-lime-300' : 'text-slate-950'
                        }`}
                      >
                        {c.title}
                      </p>
                      <p className={`text-xs ${done ? 'text-slate-300' : 'text-slate-600'}`}>
                        {c.activity}
                      </p>
                      <p
                        className={`text-[11px] font-semibold ${
                          done ? 'text-sky-300' : 'text-violet-700'
                        }`}
                      >
                        Tips {report.parentingGuide.learningStyle.toUpperCase()}: {c.vakTip}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ARAH PROFESI */}
      {activeTab === 'profesi' && (
        <div className="space-y-4">
          {/* Featured Hybrid Career */}
          <div className="relative overflow-hidden rounded-[28px] bg-slate-950 p-5 text-white shadow-lg space-y-2.5">
            <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-violet-600/40 blur-3xl" />
            <div className="relative z-10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-lime-300 text-slate-950 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  <span>Hybrid Career Match</span>
                </span>
                <span className="font-display text-sm font-bold text-lime-300">
                  {report.skillCareerPlan.hybridCareer.matchScore}% Match
                </span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug">
                {report.skillCareerPlan.hybridCareer.title}
              </h3>
              <p className="text-xs text-violet-300 font-semibold">
                {report.skillCareerPlan.hybridCareer.cluster}
              </p>
              <p className="text-xs text-slate-200 leading-relaxed bg-white/10 rounded-2xl p-3 border border-white/10">
                <strong className="text-lime-300">Kenapa cocok?</strong>{' '}
                {report.skillCareerPlan.hybridCareer.whyItFits}
              </p>
              {report.skillCareerPlan.hybridCareer.majorTrack && (
                <p className="text-[11px] text-slate-300">
                  <GraduationCap className="w-3.5 h-3.5 inline mr-1 text-lime-300" />
                  <strong className="text-white">Jalur Jurusan:</strong>{' '}
                  {report.skillCareerPlan.hybridCareer.majorTrack}
                </p>
              )}
            </div>
          </div>

          {/* Top 5 Career Pathways */}
          <div className="bento-card rounded-[28px] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-violet-600" />
              <h3 className="font-display text-sm font-bold text-slate-950">
                Top 5 Future Career Paths
              </h3>
            </div>
            <div className="space-y-2.5">
              {report.skillCareerPlan.topCareers.map((career, idx) => (
                <div
                  key={career.title}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-xs font-bold text-slate-950">
                        {idx + 1}. {career.title}
                      </p>
                      <p className="text-[11px] font-bold text-violet-600">
                        {career.cluster}
                      </p>
                    </div>
                    <span className="font-display text-[11px] font-bold text-slate-950 bg-lime-300 px-2.5 py-0.5 rounded-full shrink-0">
                      {career.matchScore}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{career.whyItFits}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {career.extracurriculars.map((ex) => (
                      <span
                        key={ex}
                        className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurricular & Major Summary */}
          <div className="bento-card rounded-[28px] p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-950">
              Ekskul &amp; Komunitas Pendukung
            </h3>
            <div className="flex flex-wrap gap-2">
              {report.skillCareerPlan.recommendedExtracurriculars.map((ex) => (
                <span
                  key={ex}
                  className="text-xs font-bold bg-violet-100 text-violet-900 px-3 py-1 rounded-full"
                >
                  {ex}
                </span>
              ))}
            </div>
            {report.skillCareerPlan.majorDirectionSummary && (
              <div className="rounded-2xl bg-slate-950 text-white p-3.5 text-xs space-y-1">
                <p className="font-display font-bold text-lime-300">
                  🎓 Arah Minat Jurusan ({report.numerology.ageStageLabel})
                </p>
                <p className="text-slate-300">{report.skillCareerPlan.majorDirectionSummary}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: ORTU GUIDE */}
      {activeTab === 'panduan' && (
        <div className="bento-card rounded-[28px] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <h3 className="font-display text-sm font-bold text-slate-950">
              Cheat Sheet Orang Tua di Rumah
            </h3>
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-3.5">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-lime-300">
              Gaya Belajar Dominan (VAK)
            </p>
            <p className="font-display text-xs font-bold mt-1">
              {report.parentingGuide.learningStyleLabel}
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="font-display text-xs font-bold text-slate-900">
              Cara Belajar Paling Efektif:
            </p>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600">
              {report.parentingGuide.homeLearningTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <p className="font-display text-xs font-bold text-slate-900">
              Cara Memuji &amp; Memotivasi:
            </p>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600">
              {report.parentingGuide.praiseAndMotivation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-display text-xs font-bold text-slate-900">
              Rekomendasi Hobi &amp; Eksplorasi:
            </p>
            <div className="flex flex-wrap gap-2">
              {report.parentingGuide.recommendedHobbies.map((hobby) => (
                <span
                  key={hobby}
                  className="text-xs font-bold bg-lime-200/80 text-slate-950 px-3 py-1 rounded-full"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-2xl bg-white/70 border border-slate-200/80 p-3.5 text-[11px] text-slate-500 leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          <strong>Disclaimer Edukatif:</strong> Peta Anakku adalah alat bantu pengenalan potensi, inspirasi mengasah skill, dan eksplorasi arah profesi anak — bukan diagnosis medis/psikologis klinis maupun batasan kaku atas cita-cita anak, karena bakat terus berkembang seiring usia dan stimulasi.
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onHome}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-white border border-slate-200 py-3.5 px-4 text-xs font-extrabold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-white border border-slate-200 py-3.5 px-4 text-xs font-extrabold text-violet-700 hover:bg-violet-50 active:scale-[0.98] transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Petakan Lagi</span>
        </button>
      </div>
      </div>
    </div>
  );
};
