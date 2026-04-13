import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Wallet, Plus, Building2, Smartphone } from 'lucide-react';

const accounts = [
  {
    id: 1,
    name: 'Main Account',
    type: 'Checking',
    balance: '$12,500.00',
    accountNumber: '**** 1234',
    icon: Wallet,
    color: 'bg-primary',
  },
  {
    id: 2,
    name: 'Savings Account',
    type: 'Savings',
    balance: '$5,250.00',
    accountNumber: '**** 5678',
    icon: Building2,
    color: 'bg-green-600',
  },
  {
    id: 3,
    name: 'Mobile Money',
    type: 'M-Pesa',
    balance: '$850.00',
    accountNumber: '+254 *** 4567',
    icon: Smartphone,
    color: 'bg-blue-600',
  },
];

export function Accounts() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-semibold text-white">My Accounts</h1>
        <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Add Account
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {accounts.map((account) => (
          <Card key={account.id} className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${account.color} rounded-lg flex items-center justify-center`}>
                <account.icon className="w-6 h-6 text-white" />
              </div>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">Details</Button>
            </div>
            <div>
              <p className="text-sm text-orange-100 px-4 mb-1">{account.type}</p>
              <h3 className="text-lg font-semibold mb-2 text-white">{account.name}</h3>
              <p className="text-2xl font-bold mb-2 text-white">{account.balance}</p>
              <p className="text-sm text-gray-400">{account.accountNumber}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
