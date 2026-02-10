import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Transaction, type Category } from '../db/db';

export function useTransactions() {
    const transactions = useLiveQuery(() =>
        db.transactions.orderBy('date').reverse().toArray()
    );

    const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
        await db.transactions.add(transaction);
    };

    const deleteTransaction = async (id: number) => {
        await db.transactions.delete(id);
    };

    return { transactions, addTransaction, deleteTransaction };
}

export function useCategories() {
    const categories = useLiveQuery(() => db.categories.toArray());

    const addCategory = async (category: Omit<Category, 'id'>) => {
        await db.categories.add(category);
    };

    return { categories, addCategory };
}
