export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  categoryId: string;
  amount: number;
  date: string; // YYYY-MM-DD
  note: string;
  createdAt: number;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
}

export interface Budget {
  categoryId: string;
  monthlyLimit: number;
  month: string; // YYYY-MM
}
