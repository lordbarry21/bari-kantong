import type { Transaction } from '../types';

export function Dashboard({ transactions }: { transactions: Transaction[] }) {
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  const isNegative = balance < 0;

  return (
    <div className={`rounded-3xl p-6 shadow-sm border transition-colors duration-300 ${isNegative ? 'bg-kantong-rose/10 border-kantong-rose/20' : 'bg-ink-dark border-ink-dark'}`}>
      <div className="mb-8">
        <p className={`text-sm font-medium mb-1 ${isNegative ? 'text-kantong-rose' : 'text-pure-surface/70'}`}>Total Saldo</p>
        <h2 className={`text-4xl font-bold tracking-tight ${isNegative ? 'text-kantong-rose' : 'text-pure-surface'}`}>
          {balance < 0 ? '-' : ''}Rp {Math.abs(balance).toLocaleString('id-ID')}
        </h2>
        {isNegative && <p className="text-xs font-semibold text-kantong-rose mt-2 bg-pure-surface/50 inline-block px-2 py-1 rounded-md shadow-sm">Waduh, saldo minus! 💸</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className={`p-4 rounded-2xl ${isNegative ? 'bg-pure-surface/80' : 'bg-pure-surface/10'}`}>
          <p className={`text-xs font-semibold mb-1 ${isNegative ? 'text-muted-metal' : 'text-pure-surface/70'}`}>Pemasukan</p>
          <p className={`text-base font-bold ${isNegative ? 'text-kantong-emerald' : 'text-pure-surface'}`}>Rp {income.toLocaleString('id-ID')}</p>
        </div>
        <div className={`p-4 rounded-2xl ${isNegative ? 'bg-pure-surface/80' : 'bg-pure-surface/10'}`}>
          <p className={`text-xs font-semibold mb-1 ${isNegative ? 'text-muted-metal' : 'text-pure-surface/70'}`}>Pengeluaran</p>
          <p className={`text-base font-bold ${isNegative ? 'text-kantong-rose' : 'text-pure-surface'}`}>Rp {expense.toLocaleString('id-ID')}</p>
        </div>
      </div>
    </div>
  );
}
