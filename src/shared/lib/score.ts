export interface MissionScoreResult {
  points: number;
  level: number;
}

interface LevelDefinition {
  level: number;
  title: string;
  requiredPoints: number;
}

const LEVEL_DEFINITIONS: LevelDefinition[] = [
  { level: 1, title: "Новичок", requiredPoints: 0 },
  { level: 2, title: "Исследователь", requiredPoints: 140 },
  { level: 3, title: "Культиватор", requiredPoints: 320 },
  { level: 4, title: "Наставник", requiredPoints: 700 },
];

export function calculateMissionScore({
  correct,
  timeSpent,
  basePoints = 80,
}: {
  correct: boolean;
  timeSpent: number;
  basePoints?: number;
}): MissionScoreResult {
  const speedBonus = Math.max(0, 20 - timeSpent) * 2;
  const correctnessBonus = correct ? 45 : 0;
  const points = Math.max(40, basePoints + speedBonus + correctnessBonus);
  return {
    points,
    level: calculateLevel(points),
  };
}

export function calculateLevel(points: number): number {
  return getLevelInfo(points).level;
}

export function getLevelInfo(points: number): LevelDefinition {
  return (
    [...LEVEL_DEFINITIONS]
      .reverse()
      .find((level) => points >= level.requiredPoints) ?? LEVEL_DEFINITIONS[0]
  );
}

export function getLevelTitle(points: number): string {
  return getLevelInfo(points).title;
}

export function buildAchievements(completedCount: number, points: number): string[] {
  const achievements: string[] = [];

  if (completedCount >= 1) achievements.push("Открыта первая миссия");
  if (points >= 180) achievements.push("Чемпион ценностей");
  if (completedCount >= 3) achievements.push("Проводник культуры");

  return achievements;
}
