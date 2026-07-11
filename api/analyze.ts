import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ZYRO_SYSTEM_PROMPT } from '../src/services/zyroSystemPrompt';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { rank, role, agent, map, title } = req.body;

  const userMessage = `
    Analyze this gameplay session and return your coaching report as JSON only:
    Player Rank: ${rank}
    Role: ${role}
    Agent: ${agent}
    Map: ${map}
    Clip Title: "${title}"
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: ZYRO_SYSTEM_PROMPT }] },
          contents: [{ parts: [{ text: userMessage }] }]
        })
      }
    );

    const data = await response.json();
    
    // Debug logging (development only)
    if (process.env.NODE_ENV === 'development') {
      console.log('Gemini API Response:', JSON.stringify(data, null, 2));
      console.log('API Key present:', !!process.env.GEMINI_API_KEY);
    }
    
    if (!response.ok) {
      throw new Error(`Gemini API error: ${data.error?.message || 'Unknown error'}`);
    }
    
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    if (!raw) {
      throw new Error('No response text from Gemini API');
    }
    
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    return res.status(200).json({
      ...parsed,
      id: Math.random().toString(36).substring(2, 15)
    });

  } catch (error) {
    console.error('Zyro analysis error:', error);
    return res.status(500).json({ error: 'Analysis failed' });
  }
}
