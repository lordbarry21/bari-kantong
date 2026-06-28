import { useState } from 'react';
import type { Budget, Transaction } from '../types';
import { EXPENSE_CATEGORIES } from '../constants';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

export function BudgetPage({ 
  budgets, 
  onSetBudget, 
  transactions 
}: { 
  budgets: Budget[], 
  onSetBudget: (b: Budget) => void,
  transactions: Transaction[] 
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentMonth = currentDate.toISOString().slice(0, 7);
  const monthName = currentDate.toLocaleString('id-ID', { month: 'long', year: 'numeric' });

  // Filter transactions for current month
  const monthExpenses = transactions.filter(t => t.type === 'expense' && t.date.startsWith(currentMonth));

  const [selectedCat, setSelectedCat] = useState(EXPENSE_CATEGORIES[0].id);
  const [amount, setAmount] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseInt(amount.replace(/\D/g, ''), 10);
    if (numAmount > 0) {
      onSetBudget({ categoryId: selectedCat, monthlyLimit: numAmount, month: currentMonth });
      setAmount('');
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 md:max-w-4xl md:mx-auto md:mt-8 md:w-full md:pt-0 pt-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-2">
        <div className="md:hidden flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-ink-dark">Anggaran</h1>
          <p className="text-muted-metal text-sm font-medium mt-1">Pantau batas pengeluaranmu.</p>
        </div>

        <div className="flex items-center justify-between bg-pure-surface rounded-xl p-2 border border-whisper-border shadow-sm md:min-w-[250px]">
          <button onClick={() => setCurrentDate(d => new Date(new Date(d).setMonth(d.getMonth() - 1)))} className="p-2 text-muted-metal hover:bg-canvas-mute rounded-lg transition-colors"><CaretLeft weight="bold" /></button>
          <span className="font-bold text-sm text-ink-dark">{monthName}</span>
          <button onClick={() => setCurrentDate(d => new Date(new Date(d).setMonth(d.getMonth() + 1)))} className="p-2 text-muted-metal hover:bg-canvas-mute rounded-lg transition-colors"><CaretRight weight="bold" /></button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        <div className="md:col-span-5 bg-pure-surface rounded-2xl p-6 shadow-sm border border-whisper-border">
          <h3 className="text-sm font-bold text-ink-dark uppercase tracking-wider mb-4">Set Anggaran</h3>
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <select value={selectedCat} onChange={e => setSelectedCat(e.target.value)} className="w-full bg-canvas-mute border border-whisper-border rounded-xl px-4 py-3 text-sm font-semibold text-ink-dark outline-none focus:ring-1 focus:ring-ink-dark">
              {EXPENSE_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <div className="flex gap-2">
              <input type="text" inputMode="numeric" placeholder="Batas Rp..." value={amount} onChange={e => {
                const val = e.target.value.replace(/\D/g, '');
                setAmount(val ? parseInt(val, 10).toLocaleString('id-ID') : '');
              }} className="flex-1 bg-canvas-mute border border-whisper-border rounded-xl px-4 py-3 text-sm font-semibold text-ink-dark outline-none focus:ring-1 focus:ring-ink-dark placeholder:text-muted-metal" />
              <button type="submit" className="bg-ink-dark text-pure-surface px-4 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform shadow-sm">Simpan</button>
            </div>
          </form>
        </div>

        <div className="md:col-span-7 space-y-4">
        {EXPENSE_CATEGORIES.map(cat => {
          const budget = budgets.find(b => b.categoryId === cat.id && b.month === currentMonth);
          if (!budget) return null;

          const spent = monthExpenses.filter(t => t.categoryId === cat.id).reduce((sum, t) => sum + t.amount, 0);
          const percent = Math.min((spent / budget.monthlyLimit) * 100, 100);
          
          let colorClass = 'bg-kantong-emerald';
          if (percent >= 100) colorClass = 'bg-kantong-rose';
          else if (percent >= 80) colorClass = 'bg-yellow-500';

          return (
            <div key={cat.id} className="bg-pure-surface rounded-2xl p-4 shadow-sm border border-whisper-border">
              <div className="flex justify-between items-end mb-2">
                <span className="font-bold text-sm text-ink-dark">{cat.name}</span>
                <span className="text-[11px] font-semibold text-muted-metal">Rp {spent.toLocaleString('id-ID')} / Rp {budget.monthlyLimit.toLocaleString('id-ID')}</span>
              </div>
              <div className="h-3 w-full bg-canvas-mute rounded-full overflow-hidden border border-whisper-border">
                <div className={`h-full ${colorClass} transition-all duration-500`} style={{ width: `${percent}%` }} />
              </div>
              {percent >= 100 ? (
                <p className="text-[10px] font-bold text-kantong-rose mt-2 uppercase tracking-wide">Over Budget! 🛑</p>
              ) : percent >= 80 ? (
                <p className="text-[10px] font-bold text-yellow-600 mt-2 uppercase tracking-wide">Hampir Habis! ⚠️</p>
              ) : null}
            </div>
          );
        })}
        {budgets.filter(b => b.month === currentMonth).length === 0 && (
          <p className="text-center text-sm font-semibold text-muted-metal py-8 bg-pure-surface rounded-2xl border border-whisper-border shadow-sm">Belum ada anggaran diset untuk bulan ini.</p>
        )}
        </div>
      </div>
    </div>
  );
}
