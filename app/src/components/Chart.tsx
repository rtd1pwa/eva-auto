import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function Chart(){
  const data = [ {name:'ม.ค.',v:10},{name:'ก.พ.',v:20},{name:'มี.ค.',v:30},{name:'เม.ย.',v:15},{name:'พ.ค.',v:40} ];
  return (
    <div className="card h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="name" /><YAxis /><Tooltip />
          <Area dataKey="v" type="monotone" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
