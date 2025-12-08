import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useForm } from 'react-hook-form';
import { Plus, X } from 'lucide-react';

const expensesData = [
    { id: 1, type: 'Fuel', amount: '$450.00', date: '2023-11-26', location: 'Shell Station #432' },
    { id: 2, type: 'Food', amount: '$25.50', date: '2023-11-26', location: 'Highway Diner' },
];

const Expenses = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    const [expenses, setExpenses] = useState(expensesData);

    const onSubmit = (data) => {
        const newExpense = {
            id: expenses.length + 1,
            type: data.type,
            amount: `$${data.amount}`,
            date: new Date().toISOString().split('T')[0],
            location: data.location
        };
        setExpenses([...expenses, newExpense]);
        setIsModalOpen(false);
        reset();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Log Expense
                </Button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Type</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {expenses.map((expense) => (
                            <TableRow key={expense.id}>
                                <TableCell className="font-medium text-gray-900">{expense.type}</TableCell>
                                <TableCell>{expense.date}</TableCell>
                                <TableCell>{expense.location}</TableCell>
                                <TableCell className="font-medium text-gray-900">{expense.amount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Simple Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium">Add Expense</h3>
                            <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-gray-500" /></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                <select
                                    {...register('type')}
                                    className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm focus:ring-blue-500"
                                >
                                    <option value="Fuel">Fuel</option>
                                    <option value="Food">Food</option>
                                    <option value="Maintenance">Maintenance</option>
                                    <option value="Toll">Toll</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                                <Input {...register('amount')} type="number" step="0.01" placeholder="0.00" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <Input {...register('location')} placeholder="Place of purchase" required />
                            </div>
                            <div className="pt-2">
                                <Button type="submit" className="w-full">Save Expense</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Expenses;
