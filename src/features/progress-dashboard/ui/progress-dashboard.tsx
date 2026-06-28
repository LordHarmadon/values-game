'use client';

import { getLevelTitle } from '@/shared/lib/score';

interface ProgressDashboardProps {
  points: number;
  level: number;
  completedCount: number;
  achievements: string[];
  missionsCount: number;
}

export function ProgressDashboard({
  points,
  level,
  completedCount,
  achievements,
  missionsCount,
}: ProgressDashboardProps) {
  const progressPercent = (completedCount / missionsCount) * 100;

  return (
    <div className="rounded-3xl border border-emerald-400/20 bg-slate-900/80 p-6 shadow-lg shadow-emerald-950/25">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Прогресс</p>
          <h2 className="text-2xl font-semibold text-white">Уровень {level} · {getLevelTitle(points)}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">ОП</p>
          <p className="text-2xl font-semibold text-emerald-200">{points}</p>
        </div>
      </div>

      <div className="mb-4 h-2 rounded-full bg-slate-800">
        <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
          <p className="text-sm text-slate-400">Выполнено миссий</p>
          <p className="text-xl font-semibold text-white">{completedCount}/{missionsCount}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
          <p className="text-sm text-slate-400">Готовность</p>
          <p className="text-xl font-semibold text-white">{Math.round(progressPercent)}%</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-slate-400">Достижения</p>
        <div className="flex flex-wrap gap-2">
          {achievements.map((achievement) => (
            <span key={achievement} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-100">
              {achievement}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
