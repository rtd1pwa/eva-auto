import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Course(){
  const router = useRouter();
  const { id } = router.query;
  const [data,setData] = useState<any>();

  useEffect(()=>{ if(id) api(`/courses/${id}`).then(setData); },[id]);

  if(!data) return <div className="p-6">กำลังโหลด...</div>;
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-2">{data.course.courseName} (รุ่น {data.course.batch}) — ปีงบ {data.course.fiscalYear}</h1>
        <div className="card">
          <h2 className="font-bold">ลิงก์ประเมิน</h2>
          {data.subjects.map((s:any,i:number)=> (
            <div key={s.id} className="border rounded-xl p-2 mt-2">{i+1}. {s.subjectName} — {s.speaker || '-'}
              <div>ลิงก์: <a className="link" href={s.formUrl} target="_blank">{s.formUrl}</a></div>
            </div>
          ))}
          <div className="border rounded-xl p-2 mt-2">แบบประเมินโครงการ: <a className="link" href={data.course.projectFormUrl} target="_blank">{data.course.projectFormUrl}</a></div>
        </div>
      </main>
    </div>
  );
}
