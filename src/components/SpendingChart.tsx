import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { Transaction } from '../types';
import { EXPENSE_CATEGORIES } from '../constants';

const COLORS = ['#202020', '#6B7280', '#9CA3AF', '#D1D5DB', '#E5E7EB', '#F3F4F6'];

export function SpendingChart({ transactions }: { transactions: Transaction[] }) {
  const expenses = transactions.filter(t => t.type === 'expense');

  if (expenses.length === 0) {
    return null;
  }

  const data = EXPENSE_CATEGORIES.map(cat => {
    const total = expenses
      .filter(t => t.categoryId === cat.id)
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat.name, value: total };
  }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

  return (
    <div className="bg-pure-surface rounded-2xl p-6 shadow-sm border border-whisper-border">
      <h3 className="text-sm font-bold text-ink-dark uppercase tracking-wider mb-4">Pengeluaran Terbesar</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: any) => `Rp ${Number(value).toLocaleString('id-ID')}`}
              contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <span className="font-semibold text-muted-metal">{d.name}</span>
            </div>
            <span className="font-bold text-ink-dark">Rp {d.value.toLocaleString('id-ID')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
