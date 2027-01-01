import type { PalmType } from './types';

export interface PalmAnalysisOutput {
  palmType: PalmType;
  ratios: {
    palmLengthToWidth: number;
    fingerToPalm: number;
  };
}

let cachedHandLandmarker: unknown = null;

async function getHandLandmarker() {
  if (cachedHandLandmarker) return cachedHandLandmarker;
  const vision = await import('@mediapipe/tasks-vision');
  const filesetResolver = await vision.FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm'
  );
  cachedHandLandmarker = await vision.HandLandmarker.createFromOptions(filesetResolver, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
      delegate: 'GPU',
    },
    runningMode: 'IMAGE',
    numHands: 1,
  });
  return cachedHandLandmarker;
}

function dist(
  a: { x: number; y: number },
  b: { x: number; y: number }
): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Local client-side MediaPipe Hand Landmarker analyzer (21 hand landmarks).
 * Measures palm length, palm width, and middle finger length to classify
 * into 4 classic hand geometry profiles: Bumi, Udara, Api, Air.
 */
export async function analyzePalmFromImage(
  imageEl: HTMLImageElement
): Promise<PalmAnalysisOutput | null> {
  try {
    const landmarker = (await getHandLandmarker()) as {
      detect: (img: HTMLImageElement) => {
        landmarks?: Array<Array<{ x: number; y: number }>>;
      };
    };

    const result = landmarker.detect(imageEl);
    const pts = result.landmarks?.[0];
    if (!pts || pts.length < 21) {
      return null;
    }

    // MediaPipe 21 Hand Landmarks:
    // 0: Wrist, 5: Index MCP, 9: Middle MCP, 12: Middle Tip, 17: Pinky MCP
    const wrist = pts[0];
    const indexMcp = pts[5];
    const middleMcp = pts[9];
    const middleTip = pts[12];
    const pinkyMcp = pts[17];

    const palmLength = dist(wrist, middleMcp);
    const palmWidth = dist(indexMcp, pinkyMcp);
    const middleFingerLength = dist(middleMcp, middleTip);

    if (palmWidth === 0 || palmLength === 0) return null;

    const palmLengthToWidth = palmLength / palmWidth;
    const fingerToPalm = middleFingerLength / palmLength;

    const isLongPalm = palmLengthToWidth >= 1.12;
    const isLongFinger = fingerToPalm >= 0.78;

    let palmType: PalmType = 'udara';
    if (!isLongPalm && !isLongFinger) {
      palmType = 'bumi';
    } else if (!isLongPalm && isLongFinger) {
      palmType = 'udara';
    } else if (isLongPalm && !isLongFinger) {
      palmType = 'api';
    } else {
      palmType = 'air';
    }

    return {
      palmType,
      ratios: {
        palmLengthToWidth: Number(palmLengthToWidth.toFixed(2)),
        fingerToPalm: Number(fingerToPalm.toFixed(2)),
      },
    };
  } catch {
    return null;
  }
}

export const PALM_META: Record<
  PalmType,
  { label: string; element: string; shortDesc: string; traits: string }
> = {
  bumi: {
    label: 'Telapak Bumi (Kokoh)',
    element: 'Bumi',
    shortDesc: 'Telapak persegi + jari relatif pendek & kuat',
    traits:
      'Praktis, tekun, teliti, suka aktivitas nyata dengan tangan, dan dapat diandalkan menuntaskan tugas.',
  },
  udara: {
    label: 'Telapak Udara (Analitis)',
    element: 'Udara',
    shortDesc: 'Telapak persegi + jari panjang & ramping',
    traits:
      'Rasa ingin tahu tinggi, komunikatif, logis, cepat menangkap konsep baru, dan senang berdiskusi.',
  },
  api: {
    label: 'Telapak Api (Dinamis)',
    element: 'Api',
    shortDesc: 'Telapak memanjang + jari relatif pendek',
    traits:
      'Energik, berani mengambil inisiatif, spontan, antusias pada tantangan baru, dan berjiwa penggerak.',
  },
  air: {
    label: 'Telapak Air (Kreatif)',
    element: 'Air',
    shortDesc: 'Telapak memanjang + jari panjang & lentur',
    traits:
      'Imajinatif, lembut, penuh empati, artistik, dan peka membaca suasana serta perasaan sekitar.',
  },
};
