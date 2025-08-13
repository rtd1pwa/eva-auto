# Training Evaluation System – Vercel + Cloud Run (Agent Mode)

## TL;DR
1) สร้าง GitHub repo ว่าง ๆ แล้ว push โค้ดนี้ขึ้นไป
2) เปิด GCP Cloud Shell → รัน: `bash bootstrap.sh`
3) รอ GitHub Actions deploy ทั้ง API (Cloud Run) และ App (Vercel)

## ENV ที่ต้องเตรียม (เก็บเป็น Secrets โดยสคริปต์จะถาม/ตั้งให้อัตโนมัติ)
- GCP: PROJECT_ID, REGION (เช่น asia-southeast1)
- Google APIs: REGISTRY_SHEET_ID, PARENT_DRIVE_FOLDER_ID, TEMPLATE_SUBJECT_FORM_ID, TEMPLATE_PROJECT_FORM_ID
- LINE: LINE_CHANNEL_ACCESS_TOKEN, LINE_TO_ID
- Vercel: VERCEL_TOKEN, VERCEL_PROJECT_ID, VERCEL_ORG_ID

> คุณสามารถเริ่มแบบเปิด Login (Google) ได้ก่อน และค่อยใส่ whitelist ทีหลัง
