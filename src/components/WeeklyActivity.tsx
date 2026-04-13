import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { id: 'sat', day: 'Sat', deposit: 250, withdraw: 150 },
  { id: 'sun', day: 'Sun', deposit: 480, withdraw: 200 },
  { id: 'mon', day: 'Mon', deposit: 320, withdraw: 250 },
  { id: 'tue', day: 'Tue', deposit: 350, withdraw: 180 },
  { id: 'wed', day: 'Wed', deposit: 480, withdraw: 220 },
  { id: 'thu', day: 'Thu', deposit: 400, withdraw: 350 },
  { id: 'fri', day: 'Fri', deposit: 520, withdraw: 280 },
];

export function WeeklyActivity() {
  return (
    <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
      <h3 className="text-lg font-semibold mb-6 text-white">Weekly Activity</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} barGap={5}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255, 107, 53, 0.1)' }}
            contentStyle={{
              backgroundColor: '#1a1d29',
              border: '1px solid #374151',
              borderRadius: '8px',
              fontSize: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              color: '#fff'
            }}
          />
          <Legend 
            iconType="circle"
            wrapperStyle={{ fontSize: '13px', paddingTop: '16px' }}
          />
          <Bar 
            dataKey="deposit" 
            fill="#ff6b35" 
            radius={[10, 10, 0, 0]} 
            name="Deposit"
            barSize={15}
          />
          <Bar 
            dataKey="withdraw" 
            fill="#4ecdc4" 
            radius={[10, 10, 0, 0]} 
            name="Withdraw"
            barSize={15}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
