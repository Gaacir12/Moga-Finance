
import { CreditCardComponent } from '../components/CreditCardComponent';
import { RecentTransactions } from '../components/RecentTransactions';
import { WeeklyActivity } from '../components/WeeklyActivity';
import { ExpenseStatistics } from '../components/ExpenseStatistics';
import { QuickTransfer } from '../components/QuickTransfer';
import { BalanceHistory } from '../components/BalanceHistory';
import { QuickStats } from '../components/QuickStats';

export function Dashboard() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Quick Stats - Compact */}
      <QuickStats />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Left Column - 2/3 width */}
        <div className="xl:col-span-2 space-y-4 sm:space-y-6">
          {/* Cards Section */}
          <CreditCardComponent />

          {/* Weekly Activity */}
          <WeeklyActivity />

          {/* Expense Statistics */}
          <ExpenseStatistics />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-4 sm:space-y-6">
          {/* Recent Transactions */}
          <RecentTransactions />

          {/* Quick Transfer */}
          <QuickTransfer />
        </div>
      </div>

      {/* Balance History - Full Width */}
      <BalanceHistory />
    </div>
  );
}
