import type { FaceShapeType } from './types';

export interface FaceAnalysisOutput {
  shape: FaceShapeType;
  confidence: number;
  ratios: {
    lengthToCheek: number;
    foreheadToJaw: number;
    cheekToJaw: number;
  };
}

let cachedLandmarker: unknown = null;

async function getFaceLandmarker() {
  if (cachedLandmarker) return cachedLandmarker;
  const vision = await import('@mediapipe/tasks-vision');
  const filesetResolver = await vision.FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm'
  );
  cachedLandmarker = await vision.FaceLandmarker.createFromOptions(filesetResolver, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
      delegate: 'GPU',
    },
    runningMode: 'IMAGE',
    numFaces: 1,
  });
  return cachedLandmarker;
}

function dist(
  a: { x: number; y: number },
  b: { x: number; y: number }
): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Local client-side MediaPipe Face Landmarker analyzer.
 * Measures 4 key facial ratios (forehead, cheekbones, jawline, face length)
 * from 468 landmarks and classifies into 5 face shapes.
 */
export async function analyzeFaceShapeFromImage(
  imageEl: HTMLImageElement
): Promise<FaceAnalysisOutput | null> {
  try {
    const landmarker = (await getFaceLandmarker()) as {
      detect: (img: HTMLImageElement) => {
        faceLandmarks?: Array<Array<{ x: number; y: number }>>;
      };
    };

    const result = landmarker.detect(imageEl);
    const landmarks = result.faceLandmarks?.[0];
    if (!landmarks || landmarks.length < 455) {
      return null;
    }

    // Standard MediaPipe 468 landmark indices
    const foreheadTop = landmarks[10];
    const chinBottom = landmarks[152];
    const leftForehead = landmarks[54];
    const rightForehead = landmarks[284];
    const leftCheek = landmarks[234];
    const rightCheek = landmarks[454];
    const leftJaw = landmarks[172];
    const rightJaw = landmarks[397];

    const faceLength = dist(foreheadTop, chinBottom);
    const foreheadWidth = dist(leftForehead, rightForehead);
    const cheekWidth = dist(leftCheek, rightCheek);
    const jawWidth = dist(leftJaw, rightJaw);

    if (cheekWidth === 0 || jawWidth === 0) return null;

    const lengthToCheek = faceLength / cheekWidth;
    const foreheadToJaw = foreheadWidth / jawWidth;
    const cheekToJaw = cheekWidth / jawWidth;

    let shape: FaceShapeType = 'oval';

    if (lengthToCheek >= 1.48) {
      shape = 'persegi_panjang';
    } else if (foreheadToJaw >= 1.18 && cheekToJaw >= 1.18) {
      shape = 'hati';
    } else if (lengthToCheek <= 1.2 && cheekToJaw <= 1.12) {
      shape = foreheadToJaw < 1.05 ? 'kotak' : 'bulat';
    } else if (cheekToJaw <= 1.09 && foreheadToJaw <= 1.08) {
      shape = 'kotak';
    } else if (lengthToCheek <= 1.28) {
      shape = 'bulat';
    } else {
      shape = 'oval';
    }

    return {
      shape,
      confidence: 0.89,
      ratios: {
        lengthToCheek: Number(lengthToCheek.toFixed(2)),
        foreheadToJaw: Number(foreheadToJaw.toFixed(2)),
        cheekToJaw: Number(cheekToJaw.toFixed(2)),
      },
    };
  } catch {
    return null;
  }
}

export const FACE_SHAPE_META: Record<
  FaceShapeType,
  { label: string; shortDesc: string; traits: string }
> = {
  oval: {
    label: 'Oval',
    shortDesc: 'Proporsional & seimbang',
    traits: 'Adaptif, diplomatis, mudah bergaul, dan mampu menyeimbangkan logika serta empati.',
  },
  bulat: {
    label: 'Bulat',
    shortDesc: 'Lembut & ramah',
    traits: 'Hangat, ekspresif, penuh empati, kooperatif, dan menyukai suasana belajar menyenangkan.',
  },
  kotak: {
    label: 'Kotak',
    shortDesc: 'Rahang tegas & kokoh',
    traits: 'Tegas, berjiwa pemimpin, berani mengambil keputusan, dan tangguh menghadapi tantangan.',
  },
  hati: {
    label: 'Hati (Segitiga)',
    shortDesc: 'Dahi lebar, dagu runcing',
    traits: 'Kreatif, penuh ide segar, intuitif, antusias, dan cepat menangkap konsep visual.',
  },
  persegi_panjang: {
    label: 'Persegi Panjang',
    shortDesc: 'Tinggi & terstruktur',
    traits: 'Analitis, tekun, terorganisir, menyukai rencana jelas, dan teliti pada detail.',
  },
};
