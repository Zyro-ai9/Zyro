const API_URL = (import.meta as any).env.VITE_API_URL || '/api/analyze';

export async function analyzeGameplay(data: {
  rank: string;
  role: string;
  agent: string;
  map: string;
  title: string;
}) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Analysis failed');
  }

  return response.json();
}