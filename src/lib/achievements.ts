export type Achievement = {
  id: string;
  name: string;
  description: string;
  threshold: number; // clicks required to unlock
  icon?: string; // optional emoji/icon
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-click", name: "First Click", description: "Make your first click.", threshold: 1, icon: "👆" },
  { id: "ten", name: "Warm Up", description: "Reach 10 clicks.", threshold: 10, icon: "🔥" },
  { id: "fifty", name: "Getting There", description: "Reach 50 clicks.", threshold: 50, icon: "🏃" },
  { id: "hundred", name: "Centurion", description: "Reach 100 clicks.", threshold: 100, icon: "💯" },
  { id: "five-hundred", name: "Grinder", description: "Reach 500 clicks.", threshold: 500, icon: "⚙️" },
  { id: "thousand", name: "Click Master", description: "Reach 1,000 clicks.", threshold: 1000, icon: "🏆" },
];

export type UnlockInfo = {
  unlocked: boolean;
  progress: number; // 0..1 progress towards this achievement based on count
};

export function getAchievementStatus(count: number) {
  const byId: Record<string, UnlockInfo> = {};
  for (const a of ACHIEVEMENTS) {
    const unlocked = count >= a.threshold;
    const prev = previousThreshold(a.threshold);
    const range = a.threshold - prev;
    const progress = Math.max(0, Math.min(1, (count - prev) / range));
    byId[a.id] = { unlocked, progress };
  }
  return byId;
}

export function previousThreshold(target: number) {
  const below = ACHIEVEMENTS.filter((a) => a.threshold < target).map((a) => a.threshold);
  return below.length ? Math.max(...below) : 0;
}

export function getLevel(count: number) {
  // Level is the number of achievements unlocked (min 0)
  const unlockedCount = ACHIEVEMENTS.filter((a) => count >= a.threshold).length;
  const level = unlockedCount;
  const next = ACHIEVEMENTS.find((a) => count < a.threshold) || null;
  const nextThreshold = next?.threshold ?? null;
  return { level, nextThreshold } as const;
}
