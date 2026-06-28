import { useState } from 'react';
import type { Transaction, TransactionType } from '../types';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../constants';
import { Plus, Minus } from '@phosphor-icons/react';

interface TransactionFormProps {
  onAdd: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
}

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const numAmount = parseInt(amount.replace(/\D/g, ''), 10);
    if (!numAmount || numAmount <= 0) {
      setError('Masukkan jumlah yang valid');
      return;
    }

    if (!categoryId) {
      setError('Pilih kategori terlebih dahulu');
      return;
    }

    if (!date) {
      setError('Pilih tanggal transaksi');
      return;
    }

    onAdd({
      type,
      amount: numAmount,
      categoryId,
      note,
      date,
    });

    setAmount('');
    setNote('');
    setCategoryId('');
    setDate(new Date().toISOString().slice(0, 10));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    setAmount(rawValue ? parseInt(rawValue, 10).toLocaleString('id-ID') : '');
  };

  return (
    <div className="bg-pure-surface rounded-2xl p-6 shadow-sm border border-whisper-border">
      <div className="flex gap-2 mb-6 p-1 bg-canvas-mute rounded-xl border border-whisper-border">
        <button
          type="button"
          onClick={() => { setType('expense'); setCategoryId(''); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${type === 'expense' ? 'bg-pure-surface text-kantong-rose shadow-sm' : 'text-muted-metal'}`}
        >
          <Minus weight="bold" /> Keluar
        </button>
        <button
          type="button"
          onClick={() => { setType('income'); setCategoryId(''); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${type === 'income' ? 'bg-pure-surface text-kantong-emerald shadow-sm' : 'text-muted-metal'}`}
        >
          <Plus weight="bold" /> Masuk
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label className="block text-xs font-semibold text-muted-metal mb-2 uppercase tracking-wider">Jumlah (Rp)</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={amount}
            onChange={handleAmountChange}
            className="w-full bg-canvas-mute border border-whisper-border rounded-xl px-4 py-4 text-2xl font-bold text-ink-dark focus:outline-none focus:border-ink-dark focus:ring-1 focus:ring-ink-dark transition-colors placeholder:text-muted-metal/50 text-center"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-metal mb-2 uppercase tracking-wider">Kategori</label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                className={`py-3 px-2 rounded-xl text-sm font-semibold transition-all border ${
                  categoryId === cat.id 
                    ? type === 'expense'
                      ? 'bg-kantong-rose/10 border-kantong-rose text-kantong-rose shadow-sm'
                      : 'bg-kantong-emerald/10 border-kantong-emerald text-kantong-emerald shadow-sm'
                    : 'bg-canvas-mute border-whisper-border text-muted-metal hover:bg-whisper-border'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-muted-metal mb-2 uppercase tracking-wider">Tanggal</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-canvas-mute border border-whisper-border rounded-xl px-4 py-3 text-sm font-medium text-ink-dark focus:outline-none focus:border-ink-dark focus:ring-1 focus:ring-ink-dark transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-metal mb-2 uppercase tracking-wider">Catatan</label>
            <input
              type="text"
              placeholder="Opsional"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-canvas-mute border border-whisper-border rounded-xl px-4 py-3 text-sm font-medium text-ink-dark focus:outline-none focus:border-ink-dark focus:ring-1 focus:ring-ink-dark transition-colors placeholder:text-muted-metal/50"
            />
          </div>
        </div>

        {error && <p className="text-sm text-kantong-rose font-semibold bg-kantong-rose/10 p-3 rounded-xl border border-kantong-rose/20">{error}</p>}

        <button
          type="submit"
          className={`w-full py-4 mt-2 rounded-xl text-pure-surface font-bold text-base active:-translate-y-[1px] active:scale-[0.98] transition-all shadow-sm ${type === 'expense' ? 'bg-ink-dark hover:bg-ink-dark/90' : 'bg-kantong-emerald hover:bg-kantong-emerald/90'}`}
        >
          Simpan {type === 'expense' ? 'Pengeluaran' : 'Pemasukan'}
        </button>
      </form>
    </div>
  );
}
