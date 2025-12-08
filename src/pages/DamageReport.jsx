import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { toast } from 'react-toastify';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { cn } from '../utils/cn';

const DamageReport = () => {
    const { register, handleSubmit, reset } = useForm();
    const [reports, setReports] = useState([
        { id: 'DR-001', date: '2023-10-15', vehicle: 'Truck #105', status: 'Fixed', description: 'Broken tail light' }
    ]);

    const onSubmit = (data) => {
        // Simulate upload
        const newReport = {
            id: `DR-00${reports.length + 1}`,
            date: new Date().toISOString().split('T')[0],
            vehicle: data.vehicle,
            status: 'Reported',
            description: data.description
        };
        setReports([newReport, ...reports]);
        toast.success('Damage report submitted successfully');
        reset();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Damage Reporting</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Form */}
                <div className="bg-white shadow sm:rounded-lg p-6">
                    <h3 className="text-lg font-medium mb-4">Report New Damage</h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle/Trailer ID</label>
                            <Input {...register('vehicle', { required: true })} placeholder="e.g. Truck #105" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description of Damage</label>
                            <textarea
                                {...register('description', { required: true })}
                                className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm focus:ring-blue-500"
                                placeholder="Describe the damage..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo</label>
                            <input
                                type="file"
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                        </div>
                        <Button type="submit" className="w-full">Submit Report</Button>
                    </form>
                </div>

                {/* List */}
                <div className="bg-white shadow sm:rounded-lg overflow-hidden">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Reports</h3>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Vehicle</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reports.map((report) => (
                                <TableRow key={report.id}>
                                    <TableCell>{report.date}</TableCell>
                                    <TableCell>{report.vehicle}</TableCell>
                                    <TableCell>
                                        <span className={cn(
                                            "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                            report.status === 'Fixed' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                                        )}>
                                            {report.status}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
};

export default DamageReport;
