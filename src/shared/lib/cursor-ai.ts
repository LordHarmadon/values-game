export interface AiHintResponse {
  hint: string;
}

export async function getCursorAiHint(missionId: string, action: string): Promise<AiHintResponse> {
  const response = await fetch(`/api/ai-hint?mission=${missionId}&action=${action}`);

  if (!response.ok) {
    throw new Error('Unable to fetch AI guidance.');
  }

  return response.json();
}
