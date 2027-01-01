import type { FullAnalysisReport } from '../engines/types';

const STORAGE_KEY = 'peta_anakku_history_v1';

export function loadSavedReports(): FullAnalysisReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Filter out incompatible older reports lacking palmInsight
    return parsed.filter((item) => item && item.palmInsight && item.faceShapeInsight);
  } catch {
    return [];
  }
}

export function saveReport(report: FullAnalysisReport): FullAnalysisReport[] {
  const existing = loadSavedReports().filter((item) => item.id !== report.id);
  const next = [report, ...existing].slice(0, 12);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors if photoDataUrl is large; retry without photo
    const slim = next.map((r) => ({
      ...r,
      input: { ...r.input, photoDataUrl: undefined },
    }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
    } catch {
      // no-op
    }
  }
  return next;
}

export function deleteSavedReport(id: string): FullAnalysisReport[] {
  const next = loadSavedReports().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // no-op
  }
  return next;
}
