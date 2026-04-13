import { CreditCardComponent } from '../components/CreditCardComponent';
import { Card } from '../components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const spendingData = [
  { id: 'jan', month: 'Jan', amount: 2400 },
  { id: 'feb', month: 'Feb', amount: 1800 },
  { id: 'mar', month: 'Mar', amount: 3200 },
  { id: 'apr', month: 'Apr', amount: 2800 },
  { id: 'may', month: 'May', amount: 3600 },
  { id: 'jun', month: 'Jun', amount: 3100 },
];

export function CreditCards() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold text-white">Credit Cards</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <CreditCardComponent />

        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <h3 className="text-lg mb-4 text-white">Card Spending Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={spendingData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1d29',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#fff'
                }}
              />
              <Bar dataKey="amount" fill="#ff6b35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Total Spending</p>
          <p className="text-2xl font-bold mb-1 text-white">$16,900</p>
          <p className="text-xs text-green-600">+5.2% from last month</p>
        </Card>
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Available Credit</p>
          <p className="text-2xl font-bold mb-1 text-white">$8,956</p>
          <p className="text-xs text-gray-400">of $25,000 limit</p>
        </Card>
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Rewards Earned</p>
          <p className="text-2xl font-bold mb-1 text-white">12,450</p>
          <p className="text-xs text-primary">Points this month</p>
        </Card>
      </div>
    </div>
  );
}
