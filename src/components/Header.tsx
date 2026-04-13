import { Search, Bell } from 'lucide-react';
import mohamud from '../assets/mohamud.png';
import { Input } from './ui/input';
import { useLocation } from 'react-router';

const routeTitles: Record<string, string> = {
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/accounts': 'Accounts',
  '/investments': 'Investments',
  '/credit-cards': 'Credit Cards',
  '/settings': 'Settings',
  '/services': 'Services',
};

export function Header() {
  const location = useLocation();
  const pageTitle = routeTitles[location.pathname] || 'Overview';

  return (
    <header className="h-20 border-b border-gray-800 bg-[#1a1d29] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Page Title */}
      <div className="flex-shrink-0">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">{pageTitle}</h2>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-400" />
          <Input
            placeholder="Search for something"
            className="pl-11 bg-[#0f1117] border-gray-700 h-12 rounded-full text-sm text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
        <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0f1117] hover:bg-[#242836] transition-colors flex items-center justify-center relative">
          <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <img src={mohamud} alt="User" className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-full border-2 border-gray-700" />
      </div>
    </header>
  );
}
