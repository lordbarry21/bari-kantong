import { useState } from 'react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import type { Transaction } from '../types';
import { Dashboard } from '../components/Dashboard';
import { TransactionList } from '../components/TransactionList';
import { SpendingChart } from '../components/SpendingChart';

export function DashboardPage({ transactions }: { transactions: Transaction[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const currentMonth = currentDate.toISOString().slice(0, 7); // YYYY-MM
  const monthName = currentDate.toLocaleString('id-ID', { month: 'long', year: 'numeric' });

  const filteredTransactions = transactions.filter(t => t.date.startsWith(currentMonth));

  const handlePrevMonth = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() - 1);
      return next;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + 1);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-2 md:pt-0 pt-8">
        <div className="md:hidden flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-ink-dark">Kantong</h1>
          <p className="text-muted-metal text-sm font-medium mt-1">Catat cepat, gak pake mikir.</p>
        </div>

        <div className="flex items-center justify-between bg-pure-surface rounded-xl p-2 border border-whisper-border shadow-sm md:min-w-[250px]">
          <button onClick={handlePrevMonth} className="p-2 text-muted-metal hover:bg-canvas-mute rounded-lg transition-colors">
            <CaretLeft weight="bold" />
          </button>
          <span className="font-bold text-sm text-ink-dark">{monthName}</span>
          <button onClick={handleNextMonth} className="p-2 text-muted-metal hover:bg-canvas-mute rounded-lg transition-colors">
            <CaretRight weight="bold" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-7 flex flex-col gap-6">
          <Dashboard transactions={filteredTransactions} />
          <SpendingChart transactions={filteredTransactions} />
        </div>
        <div className="md:col-span-5">
          <TransactionList transactions={filteredTransactions} />
        </div>
      </div>
    </div>
  );
}
