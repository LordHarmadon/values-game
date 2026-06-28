import { describe, expect, it } from "vitest";
import { buildAchievements, calculateLevel, calculateMissionScore } from "./score";

describe("game scoring", () => {
  it("awards more points for quick and correct answers", () => {
    const result = calculateMissionScore({ correct: true, timeSpent: 4 });

    expect(result.points).toBeGreaterThan(100);
    expect(result.level).toBeGreaterThan(1);
  });

  it("gives a higher level as points grow", () => {
    expect(calculateLevel(0)).toBe(1);
    expect(calculateLevel(140)).toBe(2);
    expect(calculateLevel(320)).toBe(3);
    expect(calculateLevel(700)).toBe(4);
  });

  it("adds achievements for completed missions", () => {
    const achievements = buildAchievements(3, 220);

    expect(achievements).toContain("Открыта первая миссия");
    expect(achievements).toContain("Чемпион ценностей");
    expect(achievements).toContain("Проводник культуры");
  });
});
