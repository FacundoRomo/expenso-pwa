import React, { useMemo, useState } from 'react';
import { useTransactions, useCategories } from '../hooks/useData';
import { TransactionList } from '../components/transactions/TransactionList';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';
import { startOfDay, startOfWeek, startOfMonth, startOfYear, isWithinInterval, endOfDay } from 'date-fns';
import { type Transaction } from '../db/db';

type Period = 'today' | 'week' | 'month' | 'year' | 'all';

export default function Dashboard() {
    const { transactions } = useTransactions();
    const { categories } = useCategories();
    const [period, setPeriod] = useState<Period>('month');

    const filteredTransactions = useMemo(() => {
        if (!transactions) return [];
        const now = new Date();
        let start = new Date(0);
        let end = endOfDay(now);

        switch (period) {
            case 'today': start = startOfDay(now); break;
            case 'week': start = startOfWeek(now); break;
            case 'month': start = startOfMonth(now); break;
            case 'year': start = startOfYear(now); break;
        }

        return transactions.filter((t: Transaction) => isWithinInterval(t.date, { start, end }));
    }, [transactions, period]);

    const { income, expense, balance } = useMemo(() => {
        let income = 0;
        let expense = 0;
        filteredTransactions.forEach((t: Transaction) => {
            if (t.type === 'income') income += t.amount;
            else expense += t.amount;
        });
        return { income, expense, balance: income - expense };
    }, [filteredTransactions]);

    const chartData = useMemo(() => {
        const data: Record<string, number> = {};
        filteredTransactions.filter((t: Transaction) => t.type === 'expense').forEach((t: Transaction) => {
            const catName = categories?.find((c) => c.id === t.categoryId)?.name || 'Unknown';
            data[catName] = (data[catName] || 0) + t.amount;
        });
        return Object.entries(data).map(([name, value]) => ({ name, value }));
    }, [filteredTransactions, categories]);

    const COLORS = ['#ef4444', '#f97316', '#8b5cf6', '#ec4899', '#3b82f6'];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Period Selector */}
            <div className="flex bg-muted p-1 rounded-lg overflow-x-auto no-scrollbar">
                {['today', 'week', 'month', 'year', 'all'].map((p) => (
                    <button
                        key={p}
                        onClick={() => setPeriod(p as Period)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize whitespace-nowrap transition-all ${period === p ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
                    >
                        {p}
                    </button>
                ))}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCard label="Balance" amount={balance} icon={<Wallet className="text-primary" />} />
                <StatsCard label="Income" amount={income} icon={<ArrowUpCircle className="text-green-500" />} />
                <StatsCard label="Expense" amount={expense} icon={<ArrowDownCircle className="text-red-500" />} />
            </div>

            {/* Charts & Recent List */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm min-h-[300px] flex flex-col">
                    <h2 className="text-lg font-bold mb-4">Expenses by Category</h2>
                    <div className="flex-1">
                        {chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {chartData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-muted-foreground">No expenses for this period</div>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold">Recent Transactions</h2>
                        <span className="text-sm text-muted-foreground">{filteredTransactions.length} records</span>
                    </div>
                    <TransactionList transactions={filteredTransactions.slice(0, 5)} />
                </div>
            </div>
        </div>
    );
}

function StatsCard({ label, amount, icon }: { label: string, amount: number, icon: React.ReactNode }) {
    return (
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
            <div className="p-3 bg-muted rounded-full">
                {icon}
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-bold">${amount.toLocaleString()}</p>
            </div>
        </div>
    );
}
