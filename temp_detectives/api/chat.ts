import { chatWithDetective } from '../services/geminiService';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { history, message } = req.body;
    const text = await chatWithDetective(history, message);
    res.status(200).json({ text });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}