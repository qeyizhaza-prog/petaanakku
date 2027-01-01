export type Gender = 'laki-laki' | 'perempuan';

export type AgeStage = 'balita' | 'sd_awal' | 'sd_akhir' | 'remaja';

export type FaceShapeType = 'oval' | 'bulat' | 'kotak' | 'hati' | 'persegi_panjang';

export type PalmType = 'bumi' | 'udara' | 'api' | 'air';

export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';

export type DimensionKey =
  | 'analitis'
  | 'kreativitas'
  | 'kepemimpinan'
  | 'sosial'
  | 'ketelitian';

export interface DimensionScores {
  analitis: number;
  kreativitas: number;
  kepemimpinan: number;
  sosial: number;
  ketelitian: number;
}

export interface ChildFormInput {
  fullName: string;
  nickname: string;
  birthDate: string; // YYYY-MM-DD
  gender: Gender;
  photoDataUrl?: string;
  faceShape: FaceShapeType;
  faceShapeSource: 'ai' | 'manual';
  palmType: PalmType;
  palmSource: 'ai' | 'manual';
}

export interface NumerologyResult {
  ageYears: number;
  ageStage: AgeStage;
  ageStageLabel: string;
  lifePathNumber: number;
  lifePathTitle: string;
  lifePathSummary: string;
  expressionNumber: number;
  expressionTitle: string;
  expressionSummary: string;
  dailyPersonaNumber: number;
  dailyPersonaTitle: string;
  dailyPersonaSummary: string;
  harmonyScore: number; // 0 - 100
  harmonyLabel: string;
}

export interface ArchetypeProfile {
  dimension: DimensionKey;
  title: string;
  tagline: string;
  description: string;
  badgeColor: string;
}

export interface SkillItem {
  name: string;
  category: 'Hard Skill' | 'Soft Skill' | 'Penyeimbang';
  why: string;
}

export interface AgeRoadmapPhase {
  stage: AgeStage;
  stageLabel: string;
  focusTitle: string;
  activities: string[];
  parentRole: string;
}

export interface WeeklyChallenge {
  week: number;
  title: string;
  duration: string;
  activity: string;
  vakTip: string;
}

export interface CareerSuggestion {
  title: string;
  cluster: string;
  isHybrid: boolean;
  matchScore: number;
  whyItFits: string;
  extracurriculars: string[];
  majorTrack?: string;
}

export interface SkillCareerPlan {
  primaryDimension: DimensionKey;
  secondaryDimension: DimensionKey;
  lowestDimension: DimensionKey;
  coreSkills: SkillItem[];
  balancingSkills: SkillItem[];
  currentAgeRoadmap: AgeRoadmapPhase;
  allAgeRoadmaps: AgeRoadmapPhase[];
  thirtyDayChallenge: WeeklyChallenge[];
  hybridCareer: CareerSuggestion;
  topCareers: CareerSuggestion[];
  recommendedExtracurriculars: string[];
  majorDirectionSummary?: string;
}

export interface ParentingGuide {
  learningStyle: LearningStyle;
  learningStyleLabel: string;
  homeLearningTips: string[];
  praiseAndMotivation: string[];
  recommendedHobbies: string[];
}

export interface FullAnalysisReport {
  id: string;
  createdAt: string;
  input: ChildFormInput;
  numerology: NumerologyResult;
  dimensions: DimensionScores;
  primaryArchetype: ArchetypeProfile;
  secondaryArchetype: ArchetypeProfile;
  faceShapeInsight: {
    label: string;
    traits: string;
  };
  palmInsight: {
    label: string;
    traits: string;
  };
  parentingGuide: ParentingGuide;
  skillCareerPlan: SkillCareerPlan;
}
