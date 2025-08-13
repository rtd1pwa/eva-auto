export default function FilterBar({ years, onSearch }:{ years:string[]; onSearch:(fy?:string, courseId?:string)=>void }){
  return (
    <div className="card flex gap-4 items-end">
      <div>
        <label>ปีงบประมาณ</label>
        <select id="fy" className="input">
          <option value="">ทั้งหมด</option>
          {years.map(y=> <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <button className="btn" onClick={()=>{
        const fy = (document.getElementById('fy') as HTMLSelectElement).value || undefined;
        onSearch(fy);
      }}>ค้นหา</button>
    </div>
  )
}
