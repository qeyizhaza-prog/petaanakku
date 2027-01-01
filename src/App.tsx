import { useState } from 'react';
import { Monitor, Smartphone, Sparkles, Tablet } from 'lucide-react';
import { BiometricScanScreen } from './components/BiometricScanScreen';
import { ChildIdentityScreen } from './components/ChildIdentityScreen';
import { HomeScreen } from './components/HomeScreen';
import { ReportScreen } from './components/ReportScreen';
import { runFullAnalysis } from './engines/fusionEngine';
import type { ChildFormInput, FullAnalysisReport } from './engines/types';
import {
  deleteSavedReport,
  loadSavedReports,
  saveReport,
} from './utils/storage';

type Step = 'home' | 'identity' | 'biometric' | 'report';

const INITIAL_FORM: ChildFormInput = {
  fullName: '',
  nickname: '',
  birthDate: '2019-06-15',
  gender: 'laki-laki',
  photoDataUrl: undefined,
  faceShape: 'oval',
  faceShapeSource: 'manual',
  palmType: 'udara',
  palmSource: 'manual',
};

const STEP_LABELS: Array<{ id: Step; num: number; label: string }> = [
  { id: 'identity', num: 1, label: 'Identitas' },
  { id: 'biometric', num: 2, label: 'Wajah & Telapak' },
  { id: 'report', num: 3, label: 'Laporan' },
];

export default function App() {
  const [step, setStep] = useState<Step>('home');
  const [form, setForm] = useState<ChildFormInput>(INITIAL_FORM);
  const [report, setReport] = useState<FullAnalysisReport | null>(null);
  const [history, setHistory] = useState<FullAnalysisReport[]>(() =>
    loadSavedReports()
  );

  const patchForm = (patch: Partial<ChildFormInput>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleGenerateReport = () => {
    const result = runFullAnalysis(form);
    setReport(result);
    setHistory(saveReport(result));
    setStep('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNew = () => {
    setForm(INITIAL_FORM);
    setReport(null);
    setStep('identity');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSaved = (saved: FullAnalysisReport) => {
    setReport(saved);
    setStep('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSaved = (id: string) => {
    setHistory(deleteSavedReport(id));
  };

  const stepIndex: Record<Step, number> = {
    home: 0,
    identity: 1,
    biometric: 2,
    report: 3,
  };

  return (
    <div className="min-h-screen mesh-bg flex justify-center">
      {/* Adaptive Multi-Device Container: Mobile -> Tablet (max-w-3xl) -> Desktop (max-w-6xl) */}
      <div className="w-full max-w-[460px] md:max-w-3xl lg:max-w-6xl min-h-screen flex flex-col px-4 md:px-6 lg:px-8 pt-3 md:pt-5">
        {/* Floating Glass Pill Header */}
        <header className="sticky top-3 z-30 mb-5 rounded-[24px] bg-white/80 backdrop-blur-xl border border-white shadow-[0_8px_28px_-10px_rgba(15,23,42,0.12)] px-3.5 md:px-5 py-2.5 md:py-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-2xl bg-slate-950 text-lime-300 flex items-center justify-center shadow-sm group-active:scale-95 transition">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-display text-sm md:text-base font-bold text-slate-950 leading-none tracking-tight">
                  Peta Anakku
                </p>
                <p className="text-[10px] md:text-[11px] font-semibold text-slate-500 mt-0.5">
                  Vibe • Skill • Future Career
                </p>
              </div>
            </button>

            {/* Desktop/Tablet Inline Stepper */}
            {step !== 'home' && (
              <div className="hidden md:flex items-center gap-1.5 bg-slate-100/90 p-1 rounded-full">
                {STEP_LABELS.map((s) => {
                  const active = stepIndex[step] === s.num;
                  const done = stepIndex[step] > s.num;
                  return (
                    <span
                      key={s.id}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition ${
                        active
                          ? 'bg-slate-950 text-lime-300 shadow-xs'
                          : done
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'text-slate-500'
                      }`}
                    >
                      <span>{s.num}.</span>
                      <span>{s.label}</span>
                    </span>
                  );
                })}
              </div>
            )}

            {/* Right Status Pill */}
            <div className="flex items-center gap-2">
              {step === 'home' && (
                <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  <Smartphone className="w-3.5 h-3.5 text-violet-600" />
                  <Tablet className="w-3.5 h-3.5 text-sky-600" />
                  <Monitor className="w-3.5 h-3.5 text-emerald-600" />
                  <span>HP • Tablet • Laptop</span>
                </div>
              )}

              {step !== 'home' ? (
                <span className="md:hidden inline-flex items-center gap-1 text-[11px] font-bold text-slate-950 bg-lime-300 px-3 py-1 rounded-full">
                  {step === 'report' ? '✨ Wrapped Ready' : `Step ${stepIndex[step]}/2`}
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100 px-2.5 py-1 rounded-full">
                  100% Lokal
                </span>
              )}
            </div>
          </div>

          {/* Mobile-Only Segmented Progress Bar (2 steps) */}
          {step !== 'home' && step !== 'report' && (
            <div className="grid grid-cols-2 gap-1.5 mt-2.5 md:hidden">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    stepIndex[step] >= n
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500'
                      : 'bg-slate-200/90'
                  }`}
                />
              ))}
            </div>
          )}
        </header>

        {/* Main Screen Container */}
        <main className="flex-1">
          {step === 'home' && (
            <HomeScreen
              onStart={handleStartNew}
              history={history}
              onOpenReport={handleOpenSaved}
              onDeleteReport={handleDeleteSaved}
            />
          )}

          {step === 'identity' && (
            <ChildIdentityScreen
              fullName={form.fullName}
              nickname={form.nickname}
              birthDate={form.birthDate}
              gender={form.gender}
              onChange={patchForm}
              onBack={() => setStep('home')}
              onNext={() => {
                setStep('biometric');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {step === 'biometric' && (
            <BiometricScanScreen
              photoDataUrl={form.photoDataUrl}
              faceShape={form.faceShape}
              faceShapeSource={form.faceShapeSource}
              palmType={form.palmType}
              palmSource={form.palmSource}
              onChange={patchForm}
              onBack={() => setStep('identity')}
              onNext={handleGenerateReport}
            />
          )}

          {step === 'report' && report && (
            <ReportScreen
              report={report}
              onReset={handleStartNew}
              onHome={() => setStep('home')}
            />
          )}
        </main>
      </div>
    </div>
  );
}
