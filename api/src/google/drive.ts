import { google } from 'googleapis';
import { getAuth } from './auth.js';

export async function ensureYearFolder(fiscalYear: string) {
  const parentId = process.env.PARENT_DRIVE_FOLDER_ID!;
  const auth = await getAuth();
  const drive = google.drive({ version: 'v3', auth });
  const name = `ปีงบประมาณ ${fiscalYear}`;

  const list = await drive.files.list({ q: `'${parentId}' in parents and name='${name}' and mimeType='application/vnd.google-apps.folder' and trashed=false`, fields: 'files(id,name)' });
  if (list.data.files && list.data.files[0]) return list.data.files[0].id!;

  const created = await drive.files.create({
    requestBody: { name, mimeType: 'application/vnd.google-apps.folder', parents: [parentId] }
  });
  return created.data.id!;
}

export async function createCourseFolder(yearFolderId: string, courseName: string, batch: string) {
  const auth = await getAuth();
  const drive = google.drive({ version: 'v3', auth });
  const name = `${courseName} (รุ่น ${batch})`;
  const created = await drive.files.create({
    requestBody: { name, mimeType: 'application/vnd.google-apps.folder', parents: [yearFolderId] }
  });
  return created.data.id!;
}

export async function copyFile(fileId: string, name: string, parentId: string) {
  const auth = await getAuth();
  const drive = google.drive({ version: 'v3', auth });
  const res = await drive.files.copy({ fileId, requestBody: { name, parents: [parentId] } });
  return res.data.id!;
}
