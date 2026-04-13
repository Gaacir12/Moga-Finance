import { CryptoPrices } from '../components/CryptoPrices';
import { Card } from '../components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

const portfolio = [
  {
    id: 1,
    asset: 'Bitcoin',
    symbol: 'BTC',
    amount: '0.5',
    value: '$32,176.14',
    change: '+2.45%',
    isUp: true,
  },
  {
    id: 2,
    asset: 'Ethereum',
    symbol: 'ETH',
    amount: '5.2',
    value: '$17,975.83',
    change: '+1.83%',
    isUp: true,
  },
  {
    id: 3,
    asset: 'Apple Inc.',
    symbol: 'AAPL',
    amount: '50',
    value: '$8,922.50',
    change: '+1.23%',
    isUp: true,
  },
];

export function Investments() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold text-white">Investments</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Total Portfolio Value</p>
          <p className="text-2xl sm:text-3xl font-bold mb-1 text-white">$59,074.47</p>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+2.15%</span>
          </div>
        </Card>
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">24h Change</p>
          <p className="text-2xl sm:text-3xl font-bold mb-1 text-white">+$1,234.56</p>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+2.13%</span>
          </div>
        </Card>
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Total Profit</p>
          <p className="text-2xl sm:text-3xl font-bold mb-1 text-white">$12,847.23</p>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+27.82%</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <h3 className="text-lg mb-4 text-white">My Portfolio</h3>
          <div className="space-y-4">
            {portfolio.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg bg-[#0f1117]"
              >
                <div>
                  <p className="font-medium text-white">{item.asset}</p>
                  <p className="text-sm text-gray-400">
                    {item.amount} {item.symbol}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">{item.value}</p>
                  <div className="flex items-center gap-1 justify-end">
                    {item.isUp ? (
                      <TrendingUp className="w-3 h-3 text-green-600" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-600" />
                    )}
                    <p
                      className={`text-xs font-medium ${
                        item.isUp ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {item.change}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div>
          <CryptoPrices />
        </div>
      </div>
    </div>
  );
}
