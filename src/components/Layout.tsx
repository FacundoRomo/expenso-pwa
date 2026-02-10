import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Settings } from 'lucide-react';
import { cn } from '../lib/utils'; // Assuming you have a utility for class merging

import { ThemeToggle } from './ThemeToggle';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 flex-col border-r border-border p-4">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Expenso
                    </h1>
                    <ThemeToggle />
                </div>

                <NavLink
                    to="/add"
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground p-3 rounded-xl hover:bg-primary/90 transition-colors shadow-md mb-6 font-bold"
                >
                    <PlusCircle size={20} />
                    <span>New Transaction</span>
                </NavLink>

                <nav className="space-y-2 flex-1">
                    <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
                    <NavItem to="/transactions" icon={<List size={20} />} label="Transactions" />
                    <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
                </nav>
                <div className="mt-auto">
                    {/* Profile or other footer info */}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0 relative">
                <div className="max-w-4xl mx-auto p-4 md:p-8">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-md border-t border-border flex justify-around items-center p-2 z-50 pb-safe">
                <NavItem to="/" icon={<LayoutDashboard size={24} />} label="Home" mobile />
                <NavLink to="/add" className="bg-primary text-primary-foreground p-3 rounded-full shadow-lg -mt-8 border-4 border-background">
                    <PlusCircle size={32} />
                </NavLink>
                <NavItem to="/transactions" icon={<List size={24} />} label="History" mobile />
            </nav>
        </div>
    );
}

function NavItem({ to, icon, label, mobile = false }: { to: string, icon: React.ReactNode, label: string, mobile?: boolean }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                    mobile ? "flex-col text-xs gap-1" : "text-sm font-medium",
                    isActive
                        ? "bg-secondary text-primary font-semibold"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )
            }
        >
            {icon}
            <span>{label}</span>
        </NavLink>
    );
}
