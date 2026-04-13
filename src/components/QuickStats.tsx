import { Card } from './ui/card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  {
    id: 1,
    title: 'My Balance',
    amount: '$12,500',
    icon: '💰',
  },
  {
    id: 2,
    title: 'Income',
    amount: '$8,450',
    icon: '📈',
  },
  {
    id: 3,
    title: 'Expense',
    amount: '$3,200',
    icon: '📊',
  },
  {
    id: 4,
    title: 'Total Saving',
    amount: '$5,250',
    icon: '💵',
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <Card key={stat.id} className="p-3 sm:p-4 bg-[#1a1d29] border-gray-800">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-base sm:text-lg flex-shrink-0">
              {stat.icon}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 mb-0.5">{stat.title}</p>
              <p className="text-base sm:text-lg font-semibold text-white">{stat.amount}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
