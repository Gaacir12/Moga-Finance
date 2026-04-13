import { Card } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const cryptoData = [
  {
    id: 1,
    symbol: 'BTC',
    name: 'Bitcoin',
    price: '$64,352.28',
    change: '+2.45%',
    isUp: true,
    logo: 'https://images.unsplash.com/photo-1706086699518-ebc67759cdcd?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    symbol: 'ETH',
    name: 'Ethereum',
    price: '$3,456.89',
    change: '+1.83%',
    isUp: true,
    logo: 'https://images.unsplash.com/photo-1651221436727-28b9c922db97?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    symbol: 'BNB',
    name: 'Binance',
    price: '$589.45',
    change: '-0.67%',
    isUp: false,
    logo: 'https://images.unsplash.com/photo-1651221436727-28b9c922db97?w=100&h=100&fit=crop',
  },
  {
    id: 4,
    symbol: 'SOL',
    name: 'Solana',
    price: '$145.32',
    change: '+5.21%',
    isUp: true,
    logo: 'https://images.unsplash.com/photo-1660062993659-3974d11f9d90?w=100&h=100&fit=crop',
  },
];

const stockData = [
  {
    id: 1,
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: '$178.45',
    change: '+1.23%',
    isUp: true,
  },
  {
    id: 2,
    symbol: 'GOOGL',
    name: 'Alphabet',
    price: '$142.67',
    change: '+0.89%',
    isUp: true,
  },
  {
    id: 3,
    symbol: 'MSFT',
    name: 'Microsoft',
    price: '$415.23',
    change: '-0.45%',
    isUp: false,
  },
  {
    id: 4,
    symbol: 'AMZN',
    name: 'Amazon',
    price: '$178.92',
    change: '+2.15%',
    isUp: true,
  },
];

export function CryptoPrices() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Crypto Prices */}
      <Card className="p-4 md:p-6 bg-[#1a1d29] border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base md:text-lg text-white">Crypto Market</h3>
          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
            Live
          </Badge>
        </div>
        <div className="space-y-3">
          {cryptoData.map((crypto) => (
            <div
              key={crypto.id}
              className="flex items-center justify-between p-2 md:p-3 rounded-lg hover:bg-[#242836] transition-colors"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden bg-gray-700 flex-shrink-0">
                  <ImageWithFallback
                    src={crypto.logo}
                    alt={crypto.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm md:text-base font-medium text-white">{crypto.symbol}</p>
                  <p className="text-xs text-gray-400">{crypto.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm md:text-base font-semibold text-white">{crypto.price}</p>
                <div className="flex items-center gap-1 justify-end">
                  {crypto.isUp ? (
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <p
                    className={`text-xs font-medium ${
                      crypto.isUp ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {crypto.change}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Stock Prices */}
      <Card className="p-4 md:p-6 bg-[#1a1d29] border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base md:text-lg text-white">Stock Market</h3>
          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 text-xs">
            NYSE
          </Badge>
        </div>
        <div className="space-y-3">
          {stockData.map((stock) => (
            <div
              key={stock.id}
              className="flex items-center justify-between p-2 md:p-3 rounded-lg hover:bg-[#242836] transition-colors"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {stock.symbol}
                </div>
                <div>
                  <p className="text-sm md:text-base font-medium text-white">{stock.symbol}</p>
                  <p className="text-xs text-gray-400">{stock.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm md:text-base font-semibold text-white">{stock.price}</p>
                <div className="flex items-center gap-1 justify-end">
                  {stock.isUp ? (
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <p
                    className={`text-xs font-medium ${
                      stock.isUp ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stock.change}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
