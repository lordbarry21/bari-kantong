import { useNavigate } from 'react-router-dom';
import type { Transaction } from '../types';
import { TransactionForm } from '../components/TransactionForm';

export function AddEntryPage({ onAdd }: { onAdd: (tx: Omit<Transaction, 'id' | 'createdAt'>) => void }) {
  const navigate = useNavigate();

  const handleAdd = (tx: Omit<Transaction, 'id' | 'createdAt'>) => {
    onAdd(tx);
    navigate('/');
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 md:max-w-2xl md:mx-auto md:mt-8 md:pt-0 pt-8">
      <header className="mb-2">
        <h1 className="text-2xl font-bold tracking-tight text-ink-dark">Tambah Baru</h1>
        <p className="text-muted-metal text-sm font-medium mt-1">Uang masuk atau keluar?</p>
      </header>
      <TransactionForm onAdd={handleAdd} />
    </div>
  );
}
