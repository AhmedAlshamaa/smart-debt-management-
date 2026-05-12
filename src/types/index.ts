export interface Debt {
  id: string;
  debtorName: string;
  debtorPhone: string;
  amount: number;
  currency: string;
  dueDate: string;
  description: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  paidAmount: number;
  installments: number;
  paidInstallments: number;
  createdAt: string;
  category: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalDebt: number;
  totalPaid: number;
  debtCount: number;
  avatar?: string;
}

export interface Reminder {
  id: string;
  debtId: string;
  debtorName: string;
  amount: number;
  dueDate: string;
  daysUntilDue: number;
  message: string;
}

export type Page = 'dashboard' | 'debts' | 'clients' | 'reports' | 'settings';

export interface AppSettings {
  currency: string;
  darkMode: boolean;
  language: string;
  notificationsEnabled: boolean;
  reminderDaysBefore: number;
}
