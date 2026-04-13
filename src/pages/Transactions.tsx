import { RecentTransactions } from '../components/RecentTransactions';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search, Filter, Download } from 'lucide-react';

export function Transactions() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-semibold text-white">All Transactions</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-gray-700 font-bold text-white font-bold bg-orange-600  hover:bg-orange-700 cursor-pointer  hover:text-white">
            <Filter className="w-4 h-4 mr-2   text-white " />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="border-gray-700 font-bold bg-orange-600 text-white hover:bg-orange-700 cursor-pointer hover:text-white">
            <Download className="w-4 h-4 mr-2  text-white " />
            Export
          </Button>
        </div>
      </div>

      <Card className="p-4 md:p-6 bg-[#1a1d29] border-gray-800">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 border-orange-600" />
          <Input
            placeholder="Search transactions..."
            className="pl-10 bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500"
          />
        </div>
        <RecentTransactions />
      </Card>
    </div>
  );
}
