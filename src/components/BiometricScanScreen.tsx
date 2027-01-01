import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Hand,
  ImagePlus,
  Loader2,
  ScanFace,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  analyzeFaceShapeFromImage,
  FACE_SHAPE_META,
} from '../engines/faceShapeAnalyzer';
import { analyzePalmFromImage, PALM_META } from '../engines/palmAnalyzer';
import type { FaceShapeType, PalmType } from '../engines/types';
import {
  FacePositionGuideIllustration,
  FaceShapeIcon,
  PalmPositionGuideIllustration,
  PalmTypeIcon,
} from './ScanIllustrationGuides';

interface BiometricScanScreenProps {
  photoDataUrl?: string;
  faceShape: FaceShapeType;
  faceShapeSource: 'ai' | 'manual';
  palmType: PalmType;
  palmSource: 'ai' | 'manual';
  onChange: (patch: {
    photoDataUrl?: string;
    faceShape?: FaceShapeType;
    faceShapeSource?: 'ai' | 'manual';
    palmType?: PalmType;
    palmSource?: 'ai' | 'manual';
  }) => void;
  onBack: () => void;
  onNext: () => void;
}

export const BiometricScanScreen: React.FC<BiometricScanScreenProps> = ({
  photoDataUrl,
  faceShape,
  faceShapeSource,
  palmType,
  palmSource,
  onChange,
  onBack,
  onNext,
}) => {
  const [subTab, setSubTab] = useState<'face' | 'palm'>('face');
  const [analyzingFace, setAnalyzingFace] = useState(false);
  const [faceStatusMsg, setFaceStatusMsg] = useState<string | null>(null);

  const [palmPreviewUrl, setPalmPreviewUrl] = useState<string | null>(null);
  const [analyzingPalm, setAnalyzingPalm] = useState(false);
  const [palmStatusMsg, setPalmStatusMsg] = useState<string | null>(null);

  const handleFacePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      onChange({ photoDataUrl: dataUrl });
      setAnalyzingFace(true);
      setFaceStatusMsg('Lagi baca 468 titik wajah secara lokal di perangkat...');

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        const result = await analyzeFaceShapeFromImage(img);
        setAnalyzingFace(false);
        if (result) {
          onChange({
            photoDataUrl: dataUrl,
            faceShape: result.shape,
            faceShapeSource: 'ai',
          });
          setFaceStatusMsg(
            `Ketemu! Bentuk wajah ${FACE_SHAPE_META[result.shape].label} (rasio P/L ${result.ratios.lengthToCheek}).`
          );
        } else {
          setFaceStatusMsg(
            'Foto aman tersimpan! AI belum menangkap wajah penuh — pilih bentuk wajah manual dengan panduan gambar di bawah ya.'
          );
        }
      };
      img.onerror = () => {
        setAnalyzingFace(false);
        setFaceStatusMsg('Gagal membaca foto. Anda tetap bisa pilih bentuk wajah manual.');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handlePalmPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setPalmPreviewUrl(dataUrl);
      setAnalyzingPalm(true);
      setPalmStatusMsg('AI sedang membaca 21 titik telapak & jari tangan secara lokal...');

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        const result = await analyzePalmFromImage(img);
        setAnalyzingPalm(false);
        if (result) {
          onChange({
            palmType: result.palmType,
            palmSource: 'ai',
          });
          setPalmStatusMsg(
            `Terdeteksi ${PALM_META[result.palmType].label}! (Rasio telapak ${result.ratios.palmLengthToWidth}, jari ${result.ratios.fingerToPalm}).`
          );
        } else {
          setPalmStatusMsg(
            'Telapak belum terlihat utuh oleh AI — coba foto ulang pose High-Five atau pilih manual dari 4 gambar di bawah ya.'
          );
        }
      };
      img.onerror = () => {
        setAnalyzingPalm(false);
        setPalmStatusMsg('Gagal membaca foto telapak tangan. Silakan pilih manual di bawah.');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Privacy Pill */}
      <div className="flex items-center gap-2 rounded-2xl bg-slate-950 text-slate-200 px-3.5 py-2.5 text-[11px] md:text-xs shadow-sm">
        <ShieldCheck className="w-4 h-4 text-lime-300 shrink-0" />
        <span>
          <strong>100% On-Device:</strong> Foto wajah &amp; telapak tangan diproses lokal di browser Anda, tidak pernah diunggah ke server.
        </span>
      </div>

      {/* Mobile-Only Segmented Pill Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-[22px] bg-white/80 border border-white shadow-sm lg:hidden">
        <button
          type="button"
          onClick={() => setSubTab('face')}
          className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-extrabold transition cursor-pointer ${
            subTab === 'face'
              ? 'bg-slate-950 text-lime-300 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <ScanFace className="w-4 h-4" />
          <span>1. Wajah</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('palm')}
          className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-extrabold transition cursor-pointer ${
            subTab === 'palm'
              ? 'bg-slate-950 text-lime-300 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Hand className="w-4 h-4" />
          <span>2. Telapak Tangan</span>
        </button>
      </div>

      {/* Side-by-Side Grid on Desktop (lg:grid-cols-2), Tabbed on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* PANEL 1: FACE SHAPE */}
        <div
          className={`bento-card rounded-[28px] p-5 space-y-4 ${
            subTab === 'face' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div>
            <span className="inline-block text-[11px] font-extrabold text-sky-700 bg-sky-100 px-3 py-1 rounded-full mb-2">
              Step 2A • AI Face Geometry
            </span>
            <h2 className="font-display text-xl font-bold text-slate-950 tracking-tight">
              Foto &amp; Bentuk Wajah
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ikuti ilustrasi posisi di bawah agar AI membaca bentuk wajah anak secara akurat, atau pilih manual.
            </p>
          </div>

          <FacePositionGuideIllustration />

          <div className="flex flex-col items-center gap-3.5 rounded-[24px] border-2 border-dashed border-violet-200 bg-violet-50/40 p-4">
            {photoDataUrl ? (
              <div className="relative">
                <img
                  src={photoDataUrl}
                  alt="Preview Wajah Anak"
                  className="w-28 h-28 rounded-[28px] object-cover border-4 border-white shadow-lg"
                />
                {analyzingFace && (
                  <div className="absolute inset-0 rounded-[28px] bg-slate-950/60 flex items-center justify-center">
                    <Loader2 className="w-7 h-7 text-lime-300 animate-spin" />
                  </div>
                )}
              </div>
            ) : (
              <div className="w-24 h-28 rounded-[28px] border-2 border-dashed border-violet-400 bg-white flex flex-col items-center justify-center text-violet-600 shadow-sm">
                <ScanFace className="w-8 h-8 mb-1" />
                <span className="text-[10px] font-extrabold uppercase">Oval Frame</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 w-full">
              <label className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-950 hover:bg-slate-800 text-lime-300 text-xs font-extrabold py-3 px-3 cursor-pointer active:scale-[0.98] transition">
                <Camera className="w-4 h-4" />
                <span>Kamera Wajah</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handleFacePhotoUpload}
                  className="hidden"
                />
              </label>
              <label className="flex items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-violet-300 text-slate-800 text-xs font-extrabold py-3 px-3 cursor-pointer active:scale-[0.98] transition">
                <ImagePlus className="w-4 h-4" />
                <span>Pilih Galeri</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFacePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            {faceStatusMsg && (
              <p className="text-xs text-center font-semibold text-violet-900 bg-violet-100/80 rounded-2xl px-3.5 py-2 w-full">
                {faceStatusMsg}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Bentuk Wajah ({faceShapeSource === 'ai' ? 'AI Auto' : 'Pilih Manual'})
              </span>
              <span className="text-[11px] font-extrabold text-violet-700 bg-violet-100 px-2.5 py-0.5 rounded-full">
                {FACE_SHAPE_META[faceShape].label}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(FACE_SHAPE_META) as FaceShapeType[]).map((key) => {
                const meta = FACE_SHAPE_META[key];
                const active = faceShape === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChange({ faceShape: key, faceShapeSource: 'manual' })}
                    className={`flex items-center gap-2.5 text-left p-2.5 rounded-2xl border-2 transition active:scale-[0.98] cursor-pointer ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                        : 'bg-white border-slate-200/80 hover:border-violet-300'
                    }`}
                  >
                    <FaceShapeIcon shape={key} active={active} />
                    <div className="min-w-0">
                      <p
                        className={`font-display text-xs font-bold leading-tight ${
                          active ? 'text-lime-300' : 'text-slate-950'
                        }`}
                      >
                        {meta.label}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 leading-tight ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {meta.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* PANEL 2: PALM / HAND ANALYSIS */}
        <div
          className={`bento-card rounded-[28px] p-5 space-y-4 ${
            subTab === 'palm' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div>
            <span className="inline-block text-[11px] font-extrabold text-fuchsia-700 bg-fuchsia-100 px-3 py-1 rounded-full mb-2">
              Step 2B • AI Analisa Telapak Tangan
            </span>
            <h2 className="font-display text-xl font-bold text-slate-950 tracking-tight">
              Foto &amp; Bentuk Telapak Tangan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Minta anak membuka 5 jarinya seperti <strong>High-Five</strong> lalu foto, atau pilih langsung bentuk telapak dari ilustrasi.
            </p>
          </div>

          <PalmPositionGuideIllustration />

          <div className="flex flex-col items-center gap-3.5 rounded-[24px] bg-gradient-to-br from-violet-50 to-fuchsia-50 border-2 border-dashed border-fuchsia-200 p-4">
            {palmPreviewUrl ? (
              <div className="relative">
                <img
                  src={palmPreviewUrl}
                  alt="Preview Telapak Tangan"
                  className="w-28 h-28 rounded-[28px] object-cover border-4 border-white shadow-lg"
                />
                {analyzingPalm && (
                  <div className="absolute inset-0 rounded-[28px] bg-slate-950/60 flex items-center justify-center">
                    <Loader2 className="w-7 h-7 text-lime-300 animate-spin" />
                  </div>
                )}
              </div>
            ) : (
              <div className="w-24 h-28 rounded-[28px] border-2 border-dashed border-fuchsia-400 bg-white flex flex-col items-center justify-center text-fuchsia-600 shadow-sm">
                <Hand className="w-8 h-8 mb-1" />
                <span className="text-[10px] font-extrabold uppercase">High-Five</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 w-full">
              <label className="flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-white text-xs font-extrabold py-3 px-3 shadow-md shadow-violet-500/20 cursor-pointer active:scale-[0.98] transition">
                <Camera className="w-4 h-4" />
                <span>Foto Telapak</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePalmPhotoUpload}
                  className="hidden"
                />
              </label>

              <label className="flex items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-violet-200 hover:border-violet-400 text-slate-800 text-xs font-extrabold py-3 px-3 cursor-pointer active:scale-[0.98] transition">
                <ImagePlus className="w-4 h-4 text-violet-600" />
                <span>Pilih Galeri</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePalmPhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            {palmStatusMsg && (
              <p className="text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5 text-center w-full">
                {palmStatusMsg}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Tipe Telapak Tangan ({palmSource === 'ai' ? 'AI Auto' : 'Pilih Manual'})
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-fuchsia-700 bg-fuchsia-100 px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {PALM_META[palmType].element}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(Object.keys(PALM_META) as PalmType[]).map((key) => {
                const meta = PALM_META[key];
                const active = palmType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChange({ palmType: key, palmSource: 'manual' })}
                    className={`flex items-center gap-2.5 text-left p-2.5 rounded-2xl border-2 transition active:scale-[0.98] cursor-pointer ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950 shadow-md'
                        : 'bg-white border-slate-200/80 hover:border-fuchsia-300'
                    }`}
                  >
                    <PalmTypeIcon palmType={key} active={active} />
                    <div className="min-w-0">
                      <p
                        className={`font-display text-xs font-bold leading-tight ${
                          active ? 'text-lime-300' : 'text-slate-950'
                        }`}
                      >
                        {meta.label}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 leading-tight ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {meta.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2.5 lg:max-w-lg">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 rounded-[20px] bg-white border border-slate-200/90 px-4 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Kembali</span>
        </button>

        {subTab === 'face' && (
          <button
            type="button"
            onClick={() => setSubTab('palm')}
            className="flex-1 lg:hidden flex items-center justify-center gap-2 rounded-[20px] bg-slate-950 hover:bg-slate-800 text-lime-300 font-extrabold py-3.5 px-5 shadow-lg shadow-slate-950/15 active:scale-[0.98] transition cursor-pointer"
          >
            <span>Lanjut Telapak Tangan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          className={`flex-1 items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500 hover:opacity-95 text-white font-extrabold py-3.5 px-5 shadow-lg shadow-fuchsia-500/25 active:scale-[0.98] transition cursor-pointer ${
            subTab === 'face' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <Sparkles className="w-4 h-4 text-lime-300" />
          <span>Reveal Peta Anakku ✨</span>
        </button>
      </div>
    </div>
  );
};
