import Sidebar from '../components/Sidebar';
import { StatCard } from '../components/Cards';
import FilterBar from '../components/FilterBar';
import Chart from '../components/Chart';
import { api } from '../lib/api';
import { useEffect, useState } from 'react';

export default function Home(){
  const [years,setYears] = useState<string[]>([]);
  const [stats,setStats] = useState({l1:0,courses:0,participants:0});

  useEffect(()=>{ api<{years:string[]}>('/years').then(r=>setYears(r.years)); },[]);

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-2">แดชบอร์ดผลการประเมิน</h1>
        <p className="text-slate-600 mb-4">ภาพรวมผลการฝึกอบรมทั้งหมด</p>
        <FilterBar years={years} onSearch={(fy)=>{ /* TODO: เรียก /courses?year= */ }} />
        <div className="grid grid-cols-4 gap-4 mt-4">
          <StatCard label="ระดับ 1 (Reaction)" value={stats.l1} />
          <StatCard label="จำนวนหลักสูตรทั้งหมด" value={stats.courses} />
          <StatCard label="ผู้เข้าร่วมทั้งหมด" value={stats.participants} />
          <StatCard label="คะแนนเฉลี่ย" value={0} />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Chart />
          <Chart />
        </div>
      </main>
    </div>
  );
}
