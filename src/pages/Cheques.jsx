import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useForm } from 'react-hook-form';
import { Plus, X } from 'lucide-react';

const chequesData = [
    { id: 1, number: 'CHQ-1001', amount: '$500.00', date: '2023-11-25', description: 'Advance' },
    { id: 2, number: 'CHQ-1002', amount: '$120.00', date: '2023-11-28', description: 'Reimbursement' },
];

const Cheques = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    const [cheques, setCheques] = useState(chequesData);

    const onSubmit = (data) => {
        const newCheque = {
            id: cheques.length + 1,
            number: data.number,
            amount: `$${data.amount}`,
            date: new Date().toISOString().split('T')[0],
            description: data.description
        };
        setCheques([...cheques, newCheque]);
        setIsModalOpen(false);
        reset();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Cheques</h1>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Cheque
                </Button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Cheque #</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cheques.map((cheque) => (
                            <TableRow key={cheque.id}>
                                <TableCell className="font-medium text-gray-900">{cheque.number}</TableCell>
                                <TableCell>{cheque.date}</TableCell>
                                <TableCell>{cheque.description}</TableCell>
                                <TableCell className="font-medium text-gray-900">{cheque.amount}</TableCell>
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
                            <h3 className="text-lg font-medium">Add New Cheque</h3>
                            <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-gray-500" /></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Cheque Number</label>
                                <Input {...register('number')} placeholder="e.g. CHQ-1234" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                                <Input {...register('amount')} type="number" step="0.01" placeholder="0.00" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <Input {...register('description')} placeholder="Description" required />
                            </div>
                            <div className="pt-2">
                                <Button type="submit" className="w-full">Save Cheque</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cheques;
