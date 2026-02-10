import React, { useState } from 'react';
import { useCategories } from '../hooks/useData';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { type Category } from '../db/db';

export default function SettingsPage() {

    const { categories, addCategory } = useCategories(); // Assume delete is not yet implemented in hook but layout is ready
    const [isAdding, setIsAdding] = useState(false);
    const [newCatName, setNewCatName] = useState('');
    const [newCatIcon, setNewCatIcon] = useState('Circle');

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newCatName) {
            await addCategory({
                name: newCatName,
                icon: newCatIcon,
                color: 'bg-primary', // Default color for now
                type: 'expense'
            });
            setIsAdding(false);
            setNewCatName('');
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold">Settings</h1>

            <section className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Categories</h2>
                    <button onClick={() => setIsAdding(!isAdding)} className="text-primary text-sm font-medium hover:underline">
                        {isAdding ? 'Cancel' : 'Add New'}
                    </button>
                </div>

                {isAdding && (
                    <form onSubmit={handleAdd} className="p-4 border rounded-xl space-y-4 bg-muted/30">
                        <input
                            className="w-full p-2 rounded-md bg-background border"
                            placeholder="Category Name"
                            value={newCatName}
                            onChange={e => setNewCatName(e.target.value)}
                        />
                        {/* Simplified Icon Picker for settings */}
                        <div className="flex gap-2 overflow-x-auto py-2">
                            {['Coffee', 'Car', 'Home', 'Smartphone', 'Music', 'Heart'].map(icon => (
                                <button
                                    key={icon}
                                    type="button"
                                    onClick={() => setNewCatIcon(icon)}
                                    className={cn("p-2 rounded-md border", newCatIcon === icon ? "border-primary bg-primary/20" : "border-transparent")}
                                >
                                    {(Icons as any)[icon] ? React.createElement((Icons as any)[icon], { size: 20 }) : null}
                                </button>
                            ))}
                        </div>
                        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md w-full">Save Category</button>
                    </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categories?.map((cat: Category) => {
                        const Icon = (Icons as any)[cat.icon] || Icons.HelpCircle;
                        return (
                            <div key={cat.id} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                                <div className={cn("p-2 rounded-full text-white", cat.color)}>
                                    <Icon size={18} />
                                </div>
                                <span>{cat.name}</span>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">Data Management</h2>
                <button className="text-red-500 hover:text-red-700 text-sm">Clear All Data (Dev Only)</button>
            </section>
        </div>
    );
}
