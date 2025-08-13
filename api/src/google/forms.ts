import { google } from 'googleapis';
import { getAuth } from './auth.js';

export async function setFormMeta(formId: string, title: string, description?: string) {
  const auth = await getAuth();
  const forms = google.forms({ version: 'v1', auth });
  await forms.forms.batchUpdate({
    formId,
    requestBody: { requests: [{ updateFormInfo: { info: { title, description }, updateMask: 'title,description' } }] }
  });
}
