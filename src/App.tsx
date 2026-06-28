import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Transaction, Budget } from './types';
import { Navigation } from './components/Navigation';
import { DashboardPage } from './pages/DashboardPage';
import { AddEntryPage } from './pages/AddEntryPage';
import { BudgetPage } from './pages/BudgetPage';

function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('kantong_txs', []);
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('kantong_budgets', []);

  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'createdAt'>) => {
    const tx: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setTransactions(prev => [...prev, tx]);
  };

  const handleSetBudget = (newBudget: Budget) => {
    setBudgets(prev => {
      const filtered = prev.filter(b => b.categoryId !== newBudget.categoryId || b.month !== newBudget.month);
      return [...filtered, newBudget];
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-canvas-mute md:bg-pure-surface md:pl-64 flex">
        <Navigation />
        <main className="flex-1 w-full max-w-md mx-auto md:max-w-5xl md:mx-0 md:px-12 px-6 pb-24 md:pb-12 pt-8">
          <Routes>
            <Route path="/" element={<DashboardPage transactions={transactions} />} />
            <Route path="/add" element={<AddEntryPage onAdd={handleAddTransaction} />} />
            <Route path="/budget" element={<BudgetPage budgets={budgets} onSetBudget={handleSetBudget} transactions={transactions} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
