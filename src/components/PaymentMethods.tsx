import { Card } from './ui/card';
import { Smartphone, Building2, CreditCard, Wallet, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useState } from 'react';

const paymentMethods = [
  {
    id: 1,
    name: 'Mobile Money',
    icon: Smartphone,
    description: 'M-Pesa, Airtel Money, etc.',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 2,
    name: 'Bank Transfer',
    icon: Building2,
    description: 'Direct bank transfer',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 3,
    name: 'Credit Card',
    icon: CreditCard,
    description: 'Visa, Mastercard, etc.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 4,
    name: 'Digital Wallet',
    icon: Wallet,
    description: 'PayPal, Stripe, etc.',
    color: 'bg-orange-100 text-orange-600',
  },
];

export function PaymentMethods() {
  const [selectedMethod, setSelectedMethod] = useState<number | null>(null);

  return (
    <Card className="p-4 md:p-6 bg-[#1a1d29] border-gray-800">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h3 className="text-base md:text-lg text-white">Payment Methods</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-xs md:text-sm border-gray-700 text-gray-300 hover:bg-[#242836] hover:text-white">Add Method</Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1a1d29] border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-white">Add Payment Method</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Payment Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mobile">Mobile Money</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="card">Credit Card</SelectItem>
                    <SelectItem value="wallet">Digital Wallet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Account Name</Label>
                <Input placeholder="Moamud Hassan" className="bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Account Number</Label>
                <Input placeholder="Enter account number" className="bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500" />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">
                Add Payment Method
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => setSelectedMethod(method.id)}
            className={`p-3 md:p-4 rounded-xl border-2 transition-all text-left hover:border-primary/50 ${
              selectedMethod === method.id
                ? 'border-primary bg-primary/5'
                : 'border-gray-700'
            }`}
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${method.color} flex items-center justify-center mb-2 md:mb-3`}>
              <method.icon className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h4 className="text-xs md:text-sm font-medium mb-1 text-white">{method.name}</h4>
            <p className="text-[10px] md:text-xs text-gray-400">{method.description}</p>
          </button>
        ))}
      </div>

      {selectedMethod && (
        <div className="mt-4 p-3 md:p-4 bg-[#0f1117] rounded-lg flex items-center justify-between">
          <div>
            <p className="text-xs md:text-sm font-medium text-white">Quick Transfer</p>
            <p className="text-[10px] md:text-xs text-gray-400">
              Send money using {paymentMethods.find(m => m.id === selectedMethod)?.name}
            </p>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-xs md:text-sm">
            Transfer <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2" />
          </Button>
        </div>
      )}
    </Card>
  );
}