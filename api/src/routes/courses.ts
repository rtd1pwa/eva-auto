import { Router } from 'express';
import { nanoid } from 'nanoid';
import { appendRows, listCoursesByYear, getCourse } from '../google/sheets.js';
import { ensureYearFolder, createCourseFolder, copyFile } from '../google/drive.js';
import { setFormMeta } from '../google/forms.js';
import { pushLine } from '../services/line.js';

const router = Router();

router.get('/', async (req, res) => {
  const fy = String(req.query.year || '');
  if (!fy) return res.json({ courses: [] });
  const list = await listCoursesByYear(process.env.REGISTRY_SHEET_ID!, fy);
  res.json({ courses: list });
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const data = await getCourse(process.env.REGISTRY_SHEET_ID!, id);
  // TODO: นับ responses จาก sheet (count rows-1) หากต้องการ
  res.json(data);
});

router.post('/', async (req, res) => {
  const { courseName, batch, fiscalYear, subjects = [] } = req.body as any;
  const sheetId = process.env.REGISTRY_SHEET_ID!;

  // 1) Folder
  const yearFolderId = await ensureYearFolder(fiscalYear);
  const courseFolderId = await createCourseFolder(yearFolderId, courseName, batch);

  // 2) Forms (copy template via Drive -> set title via Forms API)
  const subjectTemplate = process.env.TEMPLATE_SUBJECT_FORM_ID!;
  const projectTemplate = process.env.TEMPLATE_PROJECT_FORM_ID!;

  const courseId = nanoid(12);
  const subpageUrl = `/#/courses/${courseId}`; // ฝั่ง Next.js ใช้ Hash route หรือ pages/courses/[id]

  const subjectRows: any[] = [];
  let lineMsgs: string[] = [];
  lineMsgs.push(`แบบประเมินผลหลังการฝึกอบรม หลักสูตร "${courseName}" (รุ่น ${batch})`);

  for (let i = 0; i < subjects.length; i++) {
    const s = subjects[i];
    const name = `${courseName} (รุ่น ${batch}) – ${s.title}`;
    const formId = await copyFile(subjectTemplate, name, courseFolderId);
    await setFormMeta(formId, name, `${s.title} • วิทยากร ${s.speaker || '-'}`);
    const formUrl = `https://docs.google.com/forms/d/${formId}/viewform`;
    subjectRows.push([nanoid(10), courseId, s.title, s.speaker || '', formId, formUrl, '', '', new Date().toISOString()]);
    lineMsgs.push(`${i + 1}. หัวข้อวิชา "${s.title}" วิทยากร "${s.speaker || '-'}" ลิงก์ "${formUrl}"`);
  }

  // Project form
  const pjName = `${courseName} (รุ่น ${batch}) – แบบประเมินโครงการ`;
  const pjFormId = await copyFile(projectTemplate, pjName, courseFolderId);
  await setFormMeta(pjFormId, pjName, courseName);
  const pjFormUrl = `https://docs.google.com/forms/d/${pjFormId}/viewform`;

  // Write registry
  await appendRows(sheetId, 'Courses!A2:K', [[
    courseId, fiscalYear, courseName, batch, courseFolderId, subpageUrl,
    pjFormId, pjFormUrl, '', '', new Date().toISOString()
  ]]);
  if (subjectRows.length) await appendRows(sheetId, 'Subjects!A2:I', subjectRows);

  lineMsgs.push(`n. แบบประเมินผลโครงการฝึกอบรม ลิงก์ "${pjFormUrl}"`);
  lineMsgs.push(`Subpage: ${subpageUrl}`);
  await pushLine(lineMsgs.join('\n'));

  res.json({ ok: true, courseId, subpageUrl });
});

export default router;
