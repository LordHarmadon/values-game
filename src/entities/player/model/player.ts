export interface PlayerState {
  points: number;
  level: number;
  completedMissions: string[];
  achievements: string[];
}

export function createInitialPlayerState(): PlayerState {
  return {
    points: 0,
    level: 1,
    completedMissions: [],
    achievements: ["Первый шаг"],
  };
}
