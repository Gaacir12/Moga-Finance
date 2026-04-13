import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { id: 'jul', month: 'Jul', balance: 200 },
  { id: 'aug', month: 'Aug', balance: 400 },
  { id: 'sep', month: 'Sep', balance: 300 },
  { id: 'oct', month: 'Oct', balance: 500 },
  { id: 'nov', month: 'Nov', balance: 350 },
  { id: 'dec', month: 'Dec', balance: 600 },
  { id: 'jan', month: 'Jan', balance: 800 },
];

export function BalanceHistory() {
  return (
    <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
      <h3 className="text-lg font-semibold mb-6 text-white">Balance History</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
          <XAxis
            dataKey="month"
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
            contentStyle={{
              backgroundColor: '#1a1d29',
              border: '1px solid #374151',
              borderRadius: '8px',
              fontSize: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              color: '#fff'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="balance" 
            stroke="#ff6b35" 
            strokeWidth={3}
            dot={{ fill: '#ff6b35', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
