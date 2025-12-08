import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import {
    LayoutDashboard,
    Map,
    Receipt,
    CreditCard,
    Wrench,
    MessageSquare,
    FileText,
    Settings,
    LogOut,
    Menu,
    X,
    Video,
    ClipboardList,
    Fuel
} from 'lucide-react';
import { cn } from '../utils/cn';

const MainLayout = () => {
    const { logout, user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { name: 'Previous Trips', href: '/trips', icon: Map },
        { name: 'Cheques', href: '/cheques', icon: CreditCard },
        { name: 'Expenses', href: '/expenses', icon: Receipt },
        { name: 'Payroll', href: '/payroll', icon: FileText },
        { name: 'Damage Report', href: '/damage-report', icon: Wrench },
        { name: 'Maintenance', href: '/maintenance', icon: Wrench },
        { name: 'Gas Stations', href: '/gas-stations', icon: Fuel },
        { name: 'Tasks', href: '/tasks', icon: ClipboardList },
        { name: 'Messages', href: '/messages', icon: MessageSquare },
        { name: 'Documents', href: '/documents', icon: FileText },
        { name: 'Videos', href: '/videos', icon: Video },
        { name: 'Settings', href: '/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Desktop Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-brand-primary text-white">
                <div className="flex items-center justify-center h-16 bg-brand-secondary">
                    <h1 className="text-xl font-bold">Truck App</h1>
                </div>
                <div className="flex-1 flex flex-col overflow-y-auto">
                    <nav className="flex-1 px-2 py-4 space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={cn(
                                        location.pathname === item.href ? 'bg-brand-secondary text-white' : 'text-gray-300 hover:bg-brand-secondary hover:text-white',
                                        'group flex items-center px-2 py-2 text-sm font-medium rounded-md'
                                    )}
                                >
                                    <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="p-4 bg-brand-secondary">
                    <div className="flex items-center mb-4">
                        <div className="flex-shrink-0">
                            <div className="h-8 w-8 rounded-full bg-gray-500 flex items-center justify-center">
                                <span className="text-xs font-medium text-white">
                                    {user?.name?.charAt(0) || 'U'}
                                </span>
                            </div>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-white">{user?.name || 'Driver'}</p>
                        </div>
                    </div>
                    <Button
                        onClick={logout}
                        variant="ghost"
                        className="w-full justify-start text-gray-300 hover:text-white hover:bg-brand-primary"
                    >
                        <LogOut className="mr-3 h-5 w-5" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Mobile Header & Content Wrapper */}
            <div className="md:pl-64 flex flex-col flex-1 w-full">
                <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow md:hidden">
                    <button
                        type="button"
                        className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span className="sr-only">Open sidebar</span>
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="flex-1 px-4 flex justify-between items-center">
                        <h1 className="text-lg font-semibold text-gray-900">Truck App</h1>
                        <Button
                            onClick={logout}
                            variant="ghost"
                            size="sm"
                        >
                            <LogOut className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-40 flex md:hidden">
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setIsMobileMenuOpen(false)}></div>
                        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-brand-primary text-white">
                            <div className="absolute top-0 right-0 -mr-12 pt-2">
                                <button
                                    className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="sr-only">Close sidebar</span>
                                    <X className="h-6 w-6 text-white" />
                                </button>
                            </div>
                            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
                                <div className="flex-shrink-0 flex items-center px-4">
                                    <h1 className="text-xl font-bold">Truck App</h1>
                                </div>
                                <nav className="mt-5 px-2 space-y-1">
                                    {navigation.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <Link
                                                key={item.name}
                                                to={item.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={cn(
                                                    location.pathname === item.href ? 'bg-brand-secondary text-white' : 'text-gray-300 hover:bg-brand-secondary hover:text-white',
                                                    'group flex items-center px-2 py-2 text-base font-medium rounded-md'
                                                )}
                                            >
                                                <Icon className="mr-4 h-6 w-6" />
                                                {item.name}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            </div>
                        </div>
                    </div>
                )}

                <main className="flex-1 py-6 px-4 sm:px-6 md:px-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
