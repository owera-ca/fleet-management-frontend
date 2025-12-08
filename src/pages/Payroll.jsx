import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { cn } from '../utils/cn';
import { Button } from '../components/ui/Button';

const Payroll = () => {
    const [activeTab, setActiveTab] = useState('reports');

    const tabs = [
        { id: 'reports', label: 'Reports' },
        { id: 'settlement', label: 'Settlement' },
        { id: 'discrepancies', label: 'Discrepancies' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Payroll</h1>

            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm'
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
                {activeTab === 'reports' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Payroll Reports</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Period</TableHead>
                                    <TableHead>Total Earnings</TableHead>
                                    <TableHead>Deductions</TableHead>
                                    <TableHead>Net Pay</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Nov 1 - Nov 15, 2023</TableCell>
                                    <TableCell>$2,450.00</TableCell>
                                    <TableCell>$450.00</TableCell>
                                    <TableCell>$2,000.00</TableCell>
                                    <TableCell><span className="text-green-600 font-medium">Paid</span></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Oct 16 - Oct 31, 2023</TableCell>
                                    <TableCell>$2,600.00</TableCell>
                                    <TableCell>$500.00</TableCell>
                                    <TableCell>$2,100.00</TableCell>
                                    <TableCell><span className="text-green-600 font-medium">Paid</span></TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                )}
                {activeTab === 'settlement' && (
                    <div className="text-center py-10">
                        <p className="text-gray-500">No pending settlements.</p>
                    </div>
                )}
                {activeTab === 'discrepancies' && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Reported Discrepancies</h3>
                        <p className="text-gray-500 text-sm">If you find an error in your pay, please report it here.</p>
                        <Button>Report New Discrepancy</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payroll;
