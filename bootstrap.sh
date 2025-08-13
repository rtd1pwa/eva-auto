#!/usr/bin/env bash
set -euo pipefail

# ==== Config (กรอกครั้งแรกใน Cloud Shell) ====
read -rp "GCP PROJECT_ID: " PROJECT_ID
read -rp "GCP REGION (default: asia-southeast1): " REGION
REGION=${REGION:-asia-southeast1}

read -rp "VERCEL_TOKEN: " VERCEL_TOKEN
read -rp "VERCEL_ORG_ID: " VERCEL_ORG_ID
read -rp "VERCEL_PROJECT_ID: " VERCEL_PROJECT_ID

read -rp "REGISTRY_SHEET_ID (สร้างไว้แล้วหรือเว้นว่างให้สคริปต์สร้าง): " REGISTRY_SHEET_ID
read -rp "PARENT_DRIVE_FOLDER_ID: " PARENT_DRIVE_FOLDER_ID
read -rp "TEMPLATE_SUBJECT_FORM_ID: " TEMPLATE_SUBJECT_FORM_ID
read -rp "TEMPLATE_PROJECT_FORM_ID: " TEMPLATE_PROJECT_FORM_ID

read -rp "LINE_CHANNEL_ACCESS_TOKEN: " LINE_CHANNEL_ACCESS_TOKEN
read -rp "LINE_TO_ID: " LINE_TO_ID

API_SERVICE_NAME="training-api"
CLOUD_RUN_SA="training-api-sa"

# ==== GCP enable APIs ====
gcloud config set project "$PROJECT_ID"
gcloud services enable run.googleapis.com secretmanager.googleapis.com   drive.googleapis.com sheets.googleapis.com forms.googleapis.com iamcredentials.googleapis.com

# ==== Create Service Account ====
if ! gcloud iam service-accounts describe "$CLOUD_RUN_SA@$PROJECT_ID.iam.gserviceaccount.com" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$CLOUD_RUN_SA" --display-name "Training API SA"
fi

SA_EMAIL="$CLOUD_RUN_SA@$PROJECT_ID.iam.gserviceaccount.com"

# Roles (ปรับตามความจำเป็น)
gcloud projects add-iam-policy-binding "$PROJECT_ID"   --member="serviceAccount:$SA_EMAIL"   --role="roles/run.invoker"

gcloud projects add-iam-policy-binding "$PROJECT_ID"   --member="serviceAccount:$SA_EMAIL"   --role="roles/iam.serviceAccountTokenCreator"

gcloud projects add-iam-policy-binding "$PROJECT_ID"   --member="serviceAccount:$SA_EMAIL"   --role="roles/drive.admin"

gcloud projects add-iam-policy-binding "$PROJECT_ID"   --member="serviceAccount:$SA_EMAIL"   --role="roles/forms.editor"

gcloud projects add-iam-policy-binding "$PROJECT_ID"   --member="serviceAccount:$SA_EMAIL"   --role="roles/spreadsheets"

# ==== Registry Sheet (สร้างถ้ายังไม่มี) ====
if [[ -z "${REGISTRY_SHEET_ID}" ]]; then
  echo "Creating Registry Spreadsheet..."
  REGISTRY_SHEET_ID=$(python3 - <<'PY'
import json,sys
# Placeholder: ในที่จริงควรใช้ Sheets API; ที่นี่ให้ผู้ใช้สร้างเองถ้าจำเป็น
print("")
PY
)
  echo "REGISTRY_SHEET_ID=$REGISTRY_SHEET_ID"
fi

# ==== GitHub Secrets (ใช้ gh CLI ถ้าพร้อม) ====
if command -v gh >/dev/null 2>&1; then
  echo "Setting GitHub Secrets..."
  gh secret set GCP_PROJECT_ID --body "$PROJECT_ID"
  gh secret set GCP_REGION --body "$REGION"
  gh secret set CLOUD_RUN_SERVICE --body "$API_SERVICE_NAME"
  gh secret set CLOUD_RUN_SA --body "$SA_EMAIL"

  gh secret set REGISTRY_SHEET_ID --body "$REGISTRY_SHEET_ID"
  gh secret set PARENT_DRIVE_FOLDER_ID --body "$PARENT_DRIVE_FOLDER_ID"
  gh secret set TEMPLATE_SUBJECT_FORM_ID --body "$TEMPLATE_SUBJECT_FORM_ID"
  gh secret set TEMPLATE_PROJECT_FORM_ID --body "$TEMPLATE_PROJECT_FORM_ID"

  gh secret set LINE_CHANNEL_ACCESS_TOKEN --body "$LINE_CHANNEL_ACCESS_TOKEN"
  gh secret set LINE_TO_ID --body "$LINE_TO_ID"

  gh secret set VERCEL_TOKEN --body "$VERCEL_TOKEN"
  gh secret set VERCEL_ORG_ID --body "$VERCEL_ORG_ID"
  gh secret set VERCEL_PROJECT_ID --body "$VERCEL_PROJECT_ID"
fi

echo "Bootstrap complete. Push to GitHub to trigger Actions."
