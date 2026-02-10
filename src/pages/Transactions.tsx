import { useState } from 'react';
import { useTransactions } from '../hooks/useData';
import { TransactionList } from '../components/transactions/TransactionList';
import { Search } from 'lucide-react';
import { format } from 'date-fns';
import { type Transaction } from '../db/db';

export default function TransactionsPage() {
    const { transactions } = useTransactions();
    const [search, setSearch] = useState('');

    const filteredTransactions = transactions?.filter((t: Transaction) =>
        t.note.toLowerCase().includes(search.toLowerCase()) ||
        t.amount.toString().includes(search)
    ) || [];

    // Group by date
    const groupedTransactions = filteredTransactions.reduce((acc: Record<string, Transaction[]>, t: Transaction) => {
        const dateKey = format(t.date, 'yyyy-MM-dd');
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(t);
        return acc;
    }, {});

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Transactions</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2 rounded-lg bg-muted focus:ring-2 focus:ring-primary outline-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </header>

            <div className="space-y-8">
                {Object.entries(groupedTransactions).sort((a, b) => b[0].localeCompare(a[0])).map(([date, items]) => (
                    <div key={date}>
                        <h3 className="text-sm font-medium text-muted-foreground mb-3 sticky top-0 bg-background/95 backdrop-blur py-2">
                            {format(new Date(date), 'MMMM d, yyyy')}
                        </h3>
                        <TransactionList transactions={items || []} />
                    </div>
                ))}
            </div>
        </div>
    );
}
