import { generateQuizQuestion } from '../services/geminiService';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const question = await generateQuizQuestion();
    res.status(200).json(question);
  } catch (error: any) {
    console.error("Quiz API Error:", error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}