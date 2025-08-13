import { Router } from 'express';
import { google } from 'googleapis';
import { getAuth } from '../google/auth.js';

const router = Router();
router.get('/', async (_req, res) => {
  const sheetId = process.env.REGISTRY_SHEET_ID!;
  const auth = await getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const r = await sheets.spreadsheets.values.get({ spreadsheetId: sheetId, range: 'Courses!B2:B' });
  const set = new Set((r.data.values || []).map(v => v[0]).filter(Boolean));
  res.json({ years: Array.from(set).sort() });
});
export default router;
