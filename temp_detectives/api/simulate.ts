import { simulateLoans } from '../services/geminiService';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { malePercent, spainPercent, thrillerPercent } = req.body;
    const data = await simulateLoans(malePercent, spainPercent, thrillerPercent);
    res.status(200).json(data);
  } catch (error: any) {
    console.error("Simulation API Error:", error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}