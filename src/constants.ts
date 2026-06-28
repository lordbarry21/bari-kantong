import type { Category } from './types';

export const INCOME_CATEGORIES: Category[] = [
  { id: 'inc_allowance', name: 'Bulanan', type: 'income' },
  { id: 'inc_parttime', name: 'Part-time', type: 'income' },
  { id: 'inc_scholarship', name: 'Beasiswa', type: 'income' },
  { id: 'inc_freelance', name: 'Freelance', type: 'income' },
  { id: 'inc_other', name: 'Lainnya', type: 'income' },
];

export const EXPENSE_CATEGORIES: Category[] = [
  { id: 'exp_food', name: 'Makanan & Jajanan', type: 'expense' },
  { id: 'exp_transport', name: 'Transportasi', type: 'expense' },
  { id: 'exp_campus', name: 'Keperluan Kampus', type: 'expense' },
  { id: 'exp_entertainment', name: 'Hiburan', type: 'expense' },
  { id: 'exp_bills', name: 'Kosan / Tagihan', type: 'expense' },
  { id: 'exp_other', name: 'Lainnya', type: 'expense' },
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
