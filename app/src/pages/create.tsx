import Sidebar from '../components/Sidebar';
import { useState } from 'react';
import { api } from '../lib/api';

export default function Create(){
  const [courseName,setCourseName] = useState('');
  const [batch,setBatch] = useState('1');
  const [fiscalYear,setFiscalYear] = useState('');
  const [subs,setSubs] = useState([{ title:'', speaker:'' }]);
  const [toast,setToast] = useState('');

  function add(){ setSubs(s=>[...s,{title:'',speaker:''}]); }
  function rm(i:number){ setSubs(s=>s.filter((_,idx)=>idx!==i)); }

  async function submit(){
    if(!courseName || !batch || !fiscalYear || subs.filter(s=>s.title).length===0){
      setToast('กรุณากรอกข้อมูลให้ครบ'); return;
    }
    setToast('กำลังสร้างแบบประเมิน...');
    try{
      const r = await api<{ok:boolean,courseId:string,subpageUrl:string}>(`/courses`,{
        method:'POST', body: JSON.stringify({ courseName, batch, fiscalYear, subjects: subs.filter(s=>s.title) })
      });
      setToast('สำเร็จ! กำลังเปิดหน้ารายละเอียด...');
      window.location.href = `/courses/${r.courseId}`;
    }catch(e:any){ setToast('เกิดข้อผิดพลาด: '+e.message); }
  }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-2">สร้างแบบประเมิน</h1>
        <div className="card">
          <div className="grid grid-cols-3 gap-4">
            <div><label>ชื่อหลักสูตร *</label><input className="input" value={courseName} onChange={e=>setCourseName(e.target.value)} placeholder="กรอกชื่อหลักสูตร"/></div>
            <div><label>รุ่นที่ *</label><input className="input" value={batch} onChange={e=>setBatch(e.target.value)} placeholder="1"/></div>
            <div><label>ปีงบประมาณ *</label><input className="input" value={fiscalYear} onChange={e=>setFiscalYear(e.target.value)} placeholder="2568"/></div>
          </div>
          <div className="mt-4 font-bold">หัวข้อวิชา</div>
          {subs.map((s,i)=> (
            <div key={i} className="grid grid-cols-3 gap-2 mt-2">
              <input className="input" placeholder="ชื่อหัวข้อ" value={s.title} onChange={e=>{
                const v=[...subs]; v[i].title=e.target.value; setSubs(v);
              }}/>
              <input className="input" placeholder="ชื่อวิทยากร" value={s.speaker} onChange={e=>{ const v=[...subs]; v[i].speaker=e.target.value; setSubs(v); }}/>
              <button className="btn-outline" onClick={()=>rm(i)}>ลบ</button>
            </div>
          ))}
          <button className="btn-outline mt-2" onClick={add}>+ เพิ่มหัวข้อ</button>
          <div className="mt-4"><button className="btn" onClick={submit}>สร้างแบบฟอร์ม</button></div>
          <div className="mt-2 text-slate-600">{toast}</div>
        </div>
      </main>
    </div>
  );
}
