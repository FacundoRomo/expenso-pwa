import React from 'react';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import { type Transaction, type Category } from '../../db/db';
import { cn } from '../../lib/utils';
import { useCategories } from '../../hooks/useData';

interface TransactionItemProps {
    transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
    const { categories } = useCategories();
    const category = categories?.find(c => c.id === transaction.categoryId);
    const Icon = category ? (Icons as any)[category.icon] || Icons.HelpCircle : Icons.HelpCircle;

    return (
        <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-full text-white shadow-sm", category?.color || 'bg-gray-500')}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="font-semibold">{category?.name || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground">{format(transaction.date, 'MMM d, yyyy')}</p>
                    {transaction.note && <p className="text-xs text-muted-foreground italic mt-0.5">{transaction.note}</p>}
                </div>
            </div>

            <div className={cn("text-lg font-bold", transaction.type === 'income' ? 'text-green-500' : 'text-foreground')}>
                {transaction.type === 'expense' ? '-' : '+'}${transaction.amount.toFixed(2)}
            </div>
        </div>
    );
}

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
    if (!transactions?.length) {
        return <div className="text-center text-muted-foreground py-8">No transactions yet.</div>;
    }

    return (
        <div className="space-y-3">
            {transactions.map(t => (
                <TransactionItem key={t.id} transaction={t} />
            ))}
        </div>
    );
}
