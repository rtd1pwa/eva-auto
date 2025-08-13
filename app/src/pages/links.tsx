import Sidebar from '../components/Sidebar';
import { api } from '../lib/api';
import { useEffect, useState } from 'react';

export default function Links(){
  const [years,setYears] = useState<string[]>([]);
  const [fy,setFy] = useState('');
  const [courses,setCourses] = useState<any[]>([]);
  useEffect(()=>{ api<{years:string[]}>('/years').then(r=>setYears(r.years)); },[]);
  async function load(){ if(!fy) return setCourses([]); const r= await api<{courses:any[]}>(`/courses?year=${fy}`); setCourses(r.courses); }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-2">ลิงก์แบบประเมิน</h1>
        <div className="card flex gap-4 items-end">
          <div>
            <label>ปีงบประมาณ</label>
            <select className="input" value={fy} onChange={e=>setFy(e.target.value)}>
              <option value="">— เลือกปีงบประมาณ —</option>
              {years.map(y=> <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button className="btn" onClick={load}>ค้นหา</button>
        </div>
        <div className="mt-4">
          {!courses.length ? <div className="text-slate-600">ไม่พบหลักสูตร</div> : courses.map(c=> (
            <div key={c.id} className="card mt-2">
              <div className="font-bold">{c.courseName} (รุ่น {c.batch})</div>
              <a className="link" href={`/courses/${c.id}`}>เปิด Subpage</a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
