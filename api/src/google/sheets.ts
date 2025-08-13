import { google } from 'googleapis';
import { getAuth } from './auth.js';

export async function appendRows(sheetId: string, range: string, values: any[][]) {
  const auth = await getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range,
    valueInputOption: 'RAW',
    requestBody: { values }
  });
}

export async function listCoursesByYear(sheetId: string, fiscalYear: string) {
  const auth = await getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const res = await sheets.spreadsheets.values.get({ spreadsheetId: sheetId, range: 'Courses!A2:K' });
  const rows = res.data.values || [];
  return rows.filter(r => r[1] === fiscalYear).map(r => ({
    id: r[0], fiscalYear: r[1], courseName: r[2], batch: r[3], folderId: r[4], subpageUrl: r[5], projectFormId: r[6], projectFormUrl: r[7], projectSheetId: r[8], projectSheetUrl: r[9]
  }));
}

export async function getCourse(sheetId: string, courseId: string) {
  const auth = await getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const c = await sheets.spreadsheets.values.get({ spreadsheetId: sheetId, range: 'Courses!A2:K' });
  const row = (c.data.values || []).find(r => r[0] === courseId);
  if (!row) throw new Error('Course not found');
  const s = await sheets.spreadsheets.values.get({ spreadsheetId: sheetId, range: 'Subjects!A2:I' });
  const subs = (s.data.values || []).filter(r => r[1] === courseId).map(r => ({ id: r[0], subjectName: r[2], speaker: r[3], formId: r[4], formUrl: r[5], sheetId: r[6], sheetUrl: r[7] }));
  return { course: { id: row[0], fiscalYear: row[1], courseName: row[2], batch: row[3], folderId: row[4], subpageUrl: row[5], projectFormId: row[6], projectFormUrl: row[7], projectSheetId: row[8], projectSheetUrl: row[9] }, subjects: subs };
}
