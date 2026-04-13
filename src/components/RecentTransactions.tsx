import { Card } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';

const transactions = [
  {
    id: 1,
    category: 'Shopping',
    paymentDetails: 'Deposit from Ahmed',
    date: '28 January 2026',
    type: 'Bank Transfer',
    status: 'completed',
    amount: '+$2,500',
  },
  {
    id: 2,
    category: 'Food & Dining',
    paymentDetails: 'Payment to Fatima',
    date: '25 January 2026',
    type: 'Mobile Money',
    status: 'pending',
    amount: '-$450',
  },
  {
    id: 3,
    category: 'Income',
    paymentDetails: 'Deposit from Ibrahim',
    date: '21 January 2026',
    type: 'Bank Transfer',
    status: 'completed',
    amount: '+$1,200',
  },
  {
    id: 4,
    category: 'Utilities',
    paymentDetails: 'Payment to Aisha',
    date: '20 January 2026',
    type: 'Credit Card',
    status: 'completed',
    amount: '-$320',
  },
  {
    id: 5,
    category: 'Entertainment',
    paymentDetails: 'Payment to Omar',
    date: '18 January 2026',
    type: 'Mobile Money',
    status: 'failed',
    amount: '-$150',
  },
];

export function RecentTransactions() {
  return (
    <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
      <h3 className="text-lg font-semibold mb-5 text-white">Recent Transaction</h3>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-800 hover:bg-transparent">
              <TableHead className="font-semibold text-gray-300">Category</TableHead>
              <TableHead className="font-semibold text-gray-300">Payment Details</TableHead>
              <TableHead className="font-semibold text-gray-300">Date</TableHead>
              <TableHead className="font-semibold text-gray-300">Type</TableHead>
              <TableHead className="font-semibold text-gray-300">Status</TableHead>
              <TableHead className="text-right font-semibold text-gray-300">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id} className="hover:bg-[#242836] border-gray-800">
                <TableCell className="font-medium text-white ">{transaction.category}</TableCell>
                <TableCell className="text-gray-600 font-bold ">{transaction.paymentDetails}</TableCell>
                <TableCell className="text-gray-600 font-bold">{transaction.date}</TableCell>
                <TableCell className="text-gray-600 font-bold">{transaction.type}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      transaction.status === 'completed'
                        ? 'default'
                        : transaction.status === 'pending'
                        ? 'secondary'
                        : 'destructive'
                    }
                    className={
                      transaction.status === 'completed'
                        ? 'border border-green-600 text-green-600 px-4 py-2 bg-transparent hover:bg-white/10'
                        : transaction.status === 'pending'
                        ? 'border font-bold border-yellow-600 text-yellow-600 px-4 py-2 bg-transparent hover:bg-white/10'
                        : 'border font-bold border-red-600 text-red-600 px-4 py-2 bg-transparent hover:bg-white/10'
                    }
                  >
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-right font-semibold ${
                    transaction.amount.startsWith('+')
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {transaction.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
