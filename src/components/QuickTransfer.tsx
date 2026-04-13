import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send } from 'lucide-react';

const contacts = [
  {
    id: 1,
    name: 'Ahmed',
    role: 'CEO',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    name: 'Fatima',
    role: 'Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    name: 'Ibrahim',
    role: 'Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
];

export function QuickTransfer() {
  return (
    <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
      <h3 className="text-lg font-semibold mb-5 text-white">Quick Transfer</h3>

      <div className="flex items-center gap-3 sm:gap-4 mb-6">
        {contacts.map((contact) => (
          <div key={contact.id} className="text-center">
            <Avatar className="w-14 h-14 sm:w-16 sm:h-16 mb-2 mx-auto border-2 border-transparent hover:border-primary transition-colors cursor-pointer">
              <AvatarImage src={contact.image} />
              <AvatarFallback>{contact.name[0]}</AvatarFallback>
            </Avatar>
            <p className="text-xs font-medium text-white">{contact.name}</p>
            <p className="text-[10px] text-gray-400">{contact.role}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Write Amount</label>
          <Input
            type="number"
            placeholder="525.50"
            className="text-lg font-medium bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500"
          />
        </div>
        
        <Button className="w-full bg-orange-500 hover:bg-orange-600 h-12">
          Send
          <Send className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </Card>
  );
}
