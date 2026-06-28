import { NextResponse } from 'next/server';
import { missions } from '@/entities/mission/model/mission';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const missionId = searchParams.get('mission') ?? 'responsibility';
  const action = searchParams.get('action') ?? 'hint';
  const mission = missions.find((item) => item.id === missionId) ?? missions[0];

  try {
    const endpoint = process.env.CURSOR_AI_ENDPOINT;
    if (endpoint) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ missionId, action, missionTitle: mission.title }),
      });

      if (response.ok) {
        const payload = await response.json();
        const hint =
          typeof payload?.hint === 'string'
            ? payload.hint
            : typeof payload?.message === 'string'
              ? payload.message
              : 'Cursor AI is ready to guide the next step.';

        return NextResponse.json({ hint });
      }
    }
  } catch {
    // Fallback to built-in guidance when an external endpoint is unavailable.
  }

  const hintMap: Record<string, string> = {
    responsibility:
      'Cursor AI говорит: следи за влиянием своего решения, а не только за скоростью. Защищай доверие, признавая риск и ясно объясняя план.',
    communication:
      'Cursor AI говорит: лучший сигнал — это ранний и честный контекст. Поднимай зависимость раньше, чем дедлайн превратится в сюрприз.',
    entrepreneurship:
      'Cursor AI говорит: выбирай самый маленький эксперимент с максимальной пользой для обучения. Сначала измеряй, затем расширяй уверенно.',
    development:
      'Cursor AI говорит: сначала улучшай рабочий процесс, затем масштабируй привычку. Автоматизация и наставничество делают рост устойчивым.',
  };

  const hint = action === 'dialogue'
    ? `NPC: "${mission.title} вознаграждает смелость и ясность. ${mission.value}."`
    : hintMap[mission.id] ?? 'Cursor AI говорит: держи принцип в поле зрения и выбирай то, что соответствует ценностям компании.';

  return NextResponse.json({ hint });
}
