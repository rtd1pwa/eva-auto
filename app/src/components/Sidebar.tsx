import Link from 'next/link';
export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="text-2xl font-bold mb-4">ระบบประเมินผลฝึกอบรม</div>
      <nav className="flex flex-col gap-2">
        <Link className="link" href="/">หน้าแรก</Link>
        <Link className="link" href="/links">ลิงก์แบบประเมิน</Link>
        <Link className="link" href="/create">สร้างแบบประเมิน</Link>
      </nav>
    </aside>
  );
}
