import { google } from 'googleapis';

export function getAuth() {
  // Cloud Run มี ADC อยู่แล้ว ถ้า local ให้ใช้ GOOGLE_APPLICATION_CREDENTIALS
  return google.auth.getClient({
    scopes: [
      'https://www.googleapis.com/auth/drive',
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/forms.body',
      'https://www.googleapis.com/auth/forms.responses.readonly'
    ]
  });
}
