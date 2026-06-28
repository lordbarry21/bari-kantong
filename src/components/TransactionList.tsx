import type { Transaction } from '../types';
import { ALL_CATEGORIES } from '../constants';

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const sorted = [...transactions].sort((a, b) => b.createdAt - a.createdAt);

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 bg-pure-surface border border-whisper-border rounded-2xl shadow-sm">
        <div className="w-16 h-16 bg-canvas-mute rounded-full flex items-center justify-center mb-4 border border-whisper-border text-2xl">
          🍃
        </div>
        <p className="text-base font-bold text-ink-dark mb-1">Belum ada catatan</p>
        <p className="text-sm text-muted-metal text-center">Bulan ini masih kosong. Yuk catat pengeluaran pertamamu!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-ink-dark uppercase tracking-wider">Aktivitas Terakhir</h3>
      <div className="bg-pure-surface rounded-2xl p-4 shadow-sm border border-whisper-border flex flex-col gap-4">
        {sorted.map((tx) => {
          const category = ALL_CATEGORIES.find(c => c.id === tx.categoryId);
          const isIncome = tx.type === 'income';

          return (
            <div key={tx.id} className="flex items-center justify-between pb-4 border-b border-whisper-border last:border-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ${
                  isIncome ? 'bg-kantong-emerald/10 text-kantong-emerald border border-kantong-emerald/20' : 'bg-canvas-mute text-muted-metal border border-whisper-border'
                }`}>
                  {category?.name.charAt(0) || '?'}
                </div>
                <div>
                  <p className="font-bold text-ink-dark text-sm">{category?.name}</p>
                  <p className="text-[11px] font-semibold text-muted-metal">{tx.date} {tx.note ? `• ${tx.note}` : ''}</p>
                </div>
              </div>
              <p className={`font-bold text-sm ${isIncome ? 'text-kantong-emerald' : 'text-ink-dark'}`}>
                {isIncome ? '+' : '-'}Rp {tx.amount.toLocaleString('id-ID')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
