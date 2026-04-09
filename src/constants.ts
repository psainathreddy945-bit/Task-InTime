import { Priority, Category } from './types';

export const PRIORITY_ORDER: Record<Priority, number> = {
  'High': 0,
  'Medium': 1,
  'Low': 2,
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  'High': 'bg-rose-50 text-rose-600 border-rose-100',
  'Medium': 'bg-amber-50 text-amber-600 border-amber-100',
  'Low': 'bg-emerald-50 text-emerald-600 border-emerald-100',
};

export const PRIORITY_DOTS: Record<Priority, string> = {
  'High': 'bg-rose-500',
  'Medium': 'bg-amber-500',
  'Low': 'bg-emerald-500',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  'Work': 'bg-blue-50 text-blue-600 border-blue-100',
  'Personal': 'bg-purple-50 text-purple-600 border-purple-100',
  'Shopping': 'bg-orange-50 text-orange-600 border-orange-100',
  'Health': 'bg-pink-50 text-pink-600 border-pink-100',
  'Other': 'bg-slate-50 text-slate-600 border-slate-100',
};

export const CATEGORIES: Category[] = ['Work', 'Personal', 'Shopping', 'Health', 'Other'];
