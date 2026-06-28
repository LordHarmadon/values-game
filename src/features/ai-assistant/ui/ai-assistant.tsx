'use client';

import type { Mission } from '@/entities/mission/model/mission';

interface AiAssistantProps {
  mission: Mission | null;
  hint: string;
  loading: boolean;
  onRequestHint: () => void;
}

export function AiAssistant({ mission, hint, loading, onRequestHint }: AiAssistantProps) {
  return (
    <div className="rounded-3xl border border-fuchsia-400/20 bg-slate-900/80 p-6 shadow-lg shadow-fuchsia-950/25">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300">Cursor AI</p>
          <h2 className="text-2xl font-semibold text-white">Подсказки NPC</h2>
        </div>
        <button
          type="button"
          onClick={onRequestHint}
          className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 text-sm text-fuchsia-100 transition hover:bg-fuchsia-500/20"
        >
          {loading ? 'Думаю…' : 'Запросить подсказку'}
        </button>
      </div>

      <p className="mb-3 text-sm text-slate-400">
        {mission ? `Поддержка для ${mission.title} активна.` : 'Выберите миссию, чтобы начать диалог.'}
      </p>
      <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-6 text-slate-200">
        {hint}
      </div>
    </div>
  );
}
