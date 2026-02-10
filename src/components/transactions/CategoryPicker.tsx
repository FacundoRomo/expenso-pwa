import * as Icons from 'lucide-react';
import { cn } from '../../lib/utils';
import { type Category } from '../../db/db';

interface CategoryPickerProps {
    categories: Category[];
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export function CategoryPicker({ categories, selectedId, onSelect }: CategoryPickerProps) {
    return (
        <div className="grid grid-cols-4 gap-4">
            {categories?.map((cat) => {
                const Icon = (Icons as any)[cat.icon] || Icons.HelpCircle;
                const isSelected = selectedId === cat.id;

                return (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => cat.id && onSelect(cat.id)}
                        className={cn(
                            "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all",
                            isSelected
                                ? "border-primary bg-primary/10 scale-105 shadow-md"
                                : "border-transparent hover:bg-muted"
                        )}
                    >
                        <div className={cn("p-3 rounded-full text-white shadow-sm", cat.color)}>
                            <Icon size={24} />
                        </div>
                        <span className="text-xs font-medium truncate w-full text-center">
                            {cat.name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
