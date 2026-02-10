import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions, useCategories } from '../hooks/useData';
import { CategoryPicker } from '../components/transactions/CategoryPicker';
import { ArrowLeft, Check } from 'lucide-react';

export default function AddTransactionPage() {
    const navigate = useNavigate();
    const { addTransaction } = useTransactions();
    const { categories } = useCategories();

    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [type, setType] = useState<'expense' | 'income'>('expense');

    // Filter categories by type
    const filteredCategories = categories?.filter(c => c.type === type);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !categoryId) return;

        await addTransaction({
            amount: parseFloat(amount),
            categoryId,
            date: new Date(),
            note,
            type
        });

        navigate(-1); // Go back
    };

    return (
        <div className="flex flex-col h-full">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-muted rounded-full">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold">New Transaction</h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                {/* Type Toggle */}
                <div className="flex p-1 bg-muted rounded-lg">
                    <button
                        type="button"
                        onClick={() => setType('expense')}
                        className={`flex-1 py-2 rounded-md font-medium transition-all ${type === 'expense' ? 'bg-background shadow-sm text-red-500' : 'text-muted-foreground'}`}
                    >
                        Expense
                    </button>
                    <button
                        type="button"
                        onClick={() => setType('income')}
                        className={`flex-1 py-2 rounded-md font-medium transition-all ${type === 'income' ? 'bg-background shadow-sm text-green-500' : 'text-muted-foreground'}`}
                    >
                        Income
                    </button>
                </div>

                {/* Amount Input */}
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">$</span>
                    <input
                        type="number"
                        inputMode="decimal"
                        placeholder="0.00"
                        required
                        className="w-full text-4xl font-bold bg-transparent border-b-2 border-border focus:border-primary outline-none py-4 pl-8 text-center"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>

                {/* Category Picker */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Category</label>
                    <CategoryPicker
                        categories={filteredCategories || []}
                        selectedId={categoryId}
                        onSelect={setCategoryId}
                    />
                </div>

                {/* Note Input */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Note (Optional)</label>
                    <input
                        type="text"
                        placeholder="What is this for?"
                        className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    disabled={!amount || !categoryId}
                    className="mt-auto bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95"
                >
                    <Check /> Save Transaction
                </button>
            </form>
        </div>
    );
}
