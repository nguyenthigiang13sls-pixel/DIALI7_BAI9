export type StationId = 1 | 2 | 3 | 4 | 5 | 6;

export type ScreenState =
  | { view: 'home' }
  | { view: 'map' }
  | { view: 'station'; stationId: StationId }
  | { view: 'victory' };

export interface StationMeta {
  id: StationId;
  title: string;
  shortTitle: string;
  badgeName: string;
  subtitle: string;
  color: string;
  softBg: string;
  mapX: number;
  mapY: number;
  objective: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

export interface SavedProgress {
  /** Earned points keyed by unique task ID (e.g. "s1-drop-mediterranean") — prevents duplicate scoring */
  awardedTasks: Record<string, number>;
  /** Station IDs fully completed */
  completedStations: StationId[];
  /** Highest unlocked station (1..6) */
  unlockedUpTo: StationId;
  /** Sound effects preference */
  muted: boolean;
  /** Track last visited station for quick resume */
  lastUpdated: string;
}

export const INITIAL_PROGRESS: SavedProgress = {
  awardedTasks: {},
  completedStations: [],
  unlockedUpTo: 1,
  muted: false,
  lastUpdated: new Date().toISOString(),
};

export function getStationScore(progress: SavedProgress, stationId: StationId): number {
  const prefix = `s${stationId}-`;
  let sum = 0;
  for (const [key, val] of Object.entries(progress.awardedTasks)) {
    if (key.startsWith(prefix)) {
      sum += val;
    }
  }
  return Math.min(100, Math.round(sum));
}

export function getTotalScore(progress: SavedProgress): number {
  let total = 0;
  for (const id of [1, 2, 3, 4, 5, 6] as StationId[]) {
    total += getStationScore(progress, id);
  }
  return Math.min(600, total);
}

/**
 * Calculates fair attempt-based score so first-try answers earn full marks,
 * retries remain encouraging, and every task can only be awarded ONCE.
 */
export function calcAttemptPoints(maxPoints: number, wrongAttempts: number): number {
  if (wrongAttempts <= 0) return maxPoints;
  if (wrongAttempts === 1) return Math.round(maxPoints * 0.7);
  return Math.max(1, Math.round(maxPoints * 0.5));
}

export interface RankTier {
  title: string;
  message: string;
  accent: string;
  minScore: number;
}

export function getRankTier(score: number): RankTier {
  if (score >= 500) {
    return {
      title: 'Nhà thám hiểm xuất sắc',
      message: 'Kiến thức địa lí châu Phi của bạn thật vững vàng và ấn tượng!',
      accent: '#15803d',
      minScore: 500,
    };
  }
  if (score >= 400) {
    return {
      title: 'Nhà thám hiểm tài ba',
      message: 'Bạn đã chinh phục xuất sắc lục địa châu Phi với thành tích rất cao!',
      accent: '#d97706',
      minScore: 400,
    };
  }
  if (score >= 300) {
    return {
      title: 'Nhà thám hiểm triển vọng',
      message: 'Cố gắng thêm chút nữa ở một vài trạm để vươn tới danh hiệu cao nhất nhé!',
      accent: '#0284c7',
      minScore: 300,
    };
  }
  return {
    title: 'Tiếp tục hành trình khám phá',
    message: 'Đừng ngại thử lại! Voi con tin rằng lần sau bạn sẽ đạt điểm cao hơn nhiều.',
    accent: '#b45309',
    minScore: 0,
  };
}
