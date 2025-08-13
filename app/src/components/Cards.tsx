export function StatCard({label, value}:{label:string,value:string|number}){
  return <div className="card"><div className="text-2xl font-bold">{value}</div><div className="text-slate-600">{label}</div></div>
}
