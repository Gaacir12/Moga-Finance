import { Plus, Wifi } from 'lucide-react';
import { Card } from './ui/card';

const cards = [
  {
    id: 1,
    balance: '$5,756',
    holder: 'Mohamud Gaacir',
    number: '3778 **** **** 1234',
    validThru: '12/22',
    isPrimary: true,
  },
  {
    id: 2,
    balance: '$3,200',
    holder: 'Mohamud Gaacir',
    number: '3778 **** **** 5678',
    validThru: '12/22',
    isPrimary: false,
  },
];

export function CreditCardComponent() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white">My Cards</h3>
        
        <button className="text-sm text-primary hover:underline font-medium">
          See All
        </button>
      </div>

      <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-2">
        {cards.map((card) => (
          <Card
            key={card.id}
            className={`flex-shrink-0 w-[350px] h-[235px] p-6 text-white relative overflow-hidden ${
              card.isPrimary
                ? 'bg-gradient-to-br from-[#4c49ed] via-[#5f5ceb] to-[#726fea]'
                : 'bg-gradient-to-br from-white via-white to-gray-50 text-gray-800 border-2 border-gray-200'
            }`}
          >
            {/* Decorative circles */}
            <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full ${card.isPrimary ? 'bg-white/10' : 'bg-gray-100'}`}></div>
            <div className={`absolute -bottom-16 -left-16 w-40 h-40 rounded-full ${card.isPrimary ? 'bg-white/10' : 'bg-gray-100'}`}></div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              {/* Top Section */}
              <div className="flex items-start justify-between">
                <div>
                  <p className={`text-xs mb-1 ${card.isPrimary ? 'text-white/70' : 'text-gray-500'}`}>Balance</p>
                  <p className="text-xl font-semibold">{card.balance}</p>
                </div>
                {/* Chip on Right Top */}
                <div className="flex flex-col items-end gap-2">
                  <div className="w-12 h-9 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-md relative">
                    <div className="absolute inset-1 grid grid-cols-3 gap-[2px]">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="bg-yellow-600/20 rounded-sm"></div>
                      ))}
                    </div>
                  </div>
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Wifi className={`w-5 h-5 rotate-90 ${card.isPrimary ? 'text-white/80' : 'text-gray-400'}`} />
                  </div>
                </div>
              </div>

              {/* Middle Section - Spacer */}
              <div></div>

              {/* Bottom Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className={`text-[10px] mb-1 uppercase ${card.isPrimary ? 'text-white/60' : 'text-gray-400'}`}>
                      Card Holder
                    </p>
                    <p className="text-sm font-medium">{card.holder}</p>
                  </div>
                  <div>
                    <p className={`text-[10px] mb-1 uppercase ${card.isPrimary ? 'text-white/60' : 'text-gray-400'}`}>
                      Valid Thru
                    </p>
                    <p className="text-sm font-medium">{card.validThru}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-mono tracking-wider">{card.number}</p>
                  <div className="flex gap-1">
                    <div className={`w-7 h-7 rounded-full ${card.isPrimary ? 'bg-white/30' : 'bg-red-600'}`}></div>
                    <div className={`w-7 h-7 rounded-full ${card.isPrimary ? 'bg-white/50' : 'bg-orange-400'} -ml-3`}></div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {/* Add New Card */}
        
       
      </div>
    </div>
  );
}
