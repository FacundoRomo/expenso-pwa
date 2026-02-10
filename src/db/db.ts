import Dexie, { type Table } from 'dexie';

export type TransactionType = 'income' | 'expense';

export interface Category {
    id?: number;
    name: string;
    icon: string; // lucide icon name
    color: string;
    type: TransactionType;
}

export interface Transaction {
    id?: number;
    amount: number;
    categoryId: number;
    date: Date;
    note: string;
    type: TransactionType;
}

export class ExpensoDB extends Dexie {
    transactions!: Table<Transaction>;
    categories!: Table<Category>;

    constructor() {
        super('ExpensoDB');
        this.version(1).stores({
            transactions: '++id, categoryId, date, type', // Indexes
            categories: '++id, &name, type' // &name = unique
        });
        this.on('populate', () => this.populate());
    }

    async populate() {
        await this.categories.bulkAdd([
            { name: 'Food', icon: 'Utensils', color: 'bg-orange-500', type: 'expense' },
            { name: 'Transport', icon: 'Bus', color: 'bg-blue-500', type: 'expense' },
            { name: 'Shopping', icon: 'ShoppingBag', color: 'bg-pink-500', type: 'expense' },
            { name: 'Entertainment', icon: 'Film', color: 'bg-purple-500', type: 'expense' },
            { name: 'Bills', icon: 'Receipt', color: 'bg-red-500', type: 'expense' },
            { name: 'Salary', icon: 'Wallet', color: 'bg-green-500', type: 'income' },
            { name: 'Freelance', icon: 'Laptop', color: 'bg-emerald-500', type: 'income' },
        ]);
    }
}

export const db = new ExpensoDB();
