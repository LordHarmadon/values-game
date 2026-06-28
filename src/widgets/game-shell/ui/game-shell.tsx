'use client';

import { useEffect, useMemo, useState } from 'react';
import { missions } from '@/entities/mission/model/mission';
import { createInitialPlayerState } from '@/entities/player/model/player';
import { AiAssistant } from '@/features/ai-assistant/ui/ai-assistant';
import { GameScene } from '@/features/game-scene/ui/game-scene';
import { MissionPanel } from '@/features/mission-panel/ui/mission-panel';
import { ProgressDashboard } from '@/features/progress-dashboard/ui/progress-dashboard';
import { buildAchievements, calculateLevel, calculateMissionScore } from '@/shared/lib/score';
import { getCursorAiHint } from '@/shared/lib/cursor-ai';

export function GameShell() {
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(missions[0]?.id ?? null);
  const [playerState, setPlayerState] = useState(createInitialPlayerState);
  const [feedback, setFeedback] = useState('Выберите маяк и сделайте выбор в духе корпоративной культуры.');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [timer, setTimer] = useState(missions[0]?.timeLimit ?? 20);
  const [hint, setHint] = useState('Cursor AI готовит подсказку для текущей миссии.');
  const [loadingHint, setLoadingHint] = useState(false);

  const activeMission = useMemo(
    () => missions.find((mission) => mission.id === selectedMissionId) ?? null,
    [selectedMissionId]
  );

  useEffect(() => {
    setTimer(activeMission?.timeLimit ?? 20);
    setSelectedChoiceId(null);
    setFeedback('Выберите вариант, который лучше всего отражает ценность.');
  }, [activeMission]);

  useEffect(() => {
    if (!activeMission || selectedChoiceId) return;

    setTimer(activeMission.timeLimit);
    const interval = window.setInterval(() => {
      setTimer((current) => {
        if (current <= 1) {
          setFeedback('Время вышло. Миссию можно пересмотреть и пройти снова.');
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeMission, selectedChoiceId]);

  useEffect(() => {
    if (!activeMission) return;

    let isCancelled = false;
    const loadHint = async () => {
      setLoadingHint(true);
      try {
        const response = await getCursorAiHint(activeMission.id, 'hint');
        if (!isCancelled) {
          setHint(response.hint);
        }
      } catch {
        if (!isCancelled) {
          setHint(`Cursor AI предлагает спокойный взгляд: ${activeMission.title} ценит прозрачность, скорость и продуманные действия.`);
        }
      } finally {
        if (!isCancelled) {
          setLoadingHint(false);
        }
      }
    };

    loadHint();

    return () => {
      isCancelled = true;
    };
  }, [activeMission]);

  const handleSelectMission = (missionId: string) => {
    setSelectedMissionId(missionId);
  };

  const handleChooseOption = async (choiceId: string) => {
    if (!activeMission) return;

    const choice = activeMission.choices.find((item) => item.id === choiceId);
    if (!choice) return;

    const timeSpent = activeMission.timeLimit - timer;
    const score = calculateMissionScore({ correct: choice.isCorrect, timeSpent });
    const nextPoints = playerState.points + score.points;
    const nextCompleted = Array.from(new Set([...playerState.completedMissions, activeMission.id]));
    const nextAchievements = buildAchievements(nextCompleted.length, nextPoints);

    setPlayerState({
      points: nextPoints,
      level: calculateLevel(nextPoints),
      completedMissions: nextCompleted,
      achievements: nextAchievements,
    });
    setSelectedChoiceId(choiceId);
    setFeedback(
      choice.isCorrect
        ? `${choice.consequence}\n+${score.points} ОП начислено.`
        : `${choice.consequence}\nУрок всё равно ценен — попробуйте ещё раз с новой точки зрения.`
    );

    const aiResponse = await getCursorAiHint(activeMission.id, 'dialogue');
    setHint(aiResponse.hint);
  };

  const handleRequestHint = async () => {
    if (!activeMission) return;
    setLoadingHint(true);
    try {
      const response = await getCursorAiHint(activeMission.id, 'hint');
      setHint(response.hint);
    } catch {
      setHint(`Быстрая подсказка для ${activeMission.title}: подумайте о последствиях для команды и клиента, затем выберите вариант, который снижает риск и укрепляет доверие.`);
    } finally {
      setLoadingHint(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-8 shadow-2xl shadow-cyan-950/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Лаборатория корпоративных ценностей</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">Интерактивное путешествие по корпоративной культуре.</h1>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-300">
              Исследуйте 3D-миссии, открывайте инсайты и изучайте принципы, которые помогают команде действовать быстро и осознанно.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
            Передвигайтесь клавишами WASD или стрелками и кликайте по маякам, чтобы начать миссию.
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <GameScene missions={missions} selectedMissionId={selectedMissionId} onSelectMission={handleSelectMission} />
          <ProgressDashboard
            points={playerState.points}
            level={playerState.level}
            completedCount={playerState.completedMissions.length}
            achievements={playerState.achievements}
            missionsCount={missions.length}
          />
        </div>

        <div className="space-y-6">
          <MissionPanel
            mission={activeMission}
            timer={timer}
            selectedChoiceId={selectedChoiceId}
            onChoose={handleChooseOption}
          />
          <div className="rounded-3xl border border-amber-400/20 bg-slate-900/80 p-6 shadow-lg shadow-amber-950/25">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Прямая обратная связь</p>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-200">{feedback}</p>
          </div>
          <AiAssistant mission={activeMission} hint={hint} loading={loadingHint} onRequestHint={handleRequestHint} />
        </div>
      </div>
    </div>
  );
}
