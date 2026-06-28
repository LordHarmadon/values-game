'use client';

import type { Mission } from '@/entities/mission/model/mission';

interface MissionPanelProps {
  mission: Mission | null;
  timer: number;
  selectedChoiceId: string | null;
  onChoose: (choiceId: string) => void;
}

export function MissionPanel({ mission, timer, selectedChoiceId, onChoose }: MissionPanelProps) {
  if (!mission) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-6 shadow-lg shadow-cyan-950/30">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Задание</p>
          <h2 className="text-2xl font-semibold text-white">{mission.title}</h2>
        </div>
        <div className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-sm text-cyan-100">
          {timer} с
        </div>
      </div>

      <p className="mb-3 text-sm leading-6 text-slate-300">{mission.description}</p>
      <p className="mb-5 rounded-2xl border border-amber-400/20 bg-amber-500/10 p-3 text-sm text-amber-200">
        {mission.prompt}
      </p>

      <div className="space-y-3">
        {mission.choices.map((choice) => {
          const isActive = selectedChoiceId === choice.id;
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice.id)}
              className={`w-full rounded-2xl border p-3 text-left text-sm transition ${
                isActive
                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100'
                  : 'border-white/10 bg-slate-950/70 text-slate-300 hover:border-cyan-400/40 hover:bg-slate-800'
              }`}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
