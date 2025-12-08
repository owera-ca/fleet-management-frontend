import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { cn } from '../utils/cn';

const tasksData = [
    { id: 1, title: 'Inspect Tires', dueDate: '2023-11-20', status: 'Completed', assignedBy: 'Safety Officer' },
    { id: 2, title: 'Upload Fuel Receipts', dueDate: '2023-11-22', status: 'Pending', assignedBy: 'Accounts' },
    { id: 3, title: 'Sign New Policy', dueDate: '2023-11-25', status: 'Pending', assignedBy: 'Dispatch' },
];

const Tasks = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Task Title</TableHead>
                            <TableHead>Assigned By</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasksData.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium text-gray-900">{task.title}</TableCell>
                                <TableCell>{task.assignedBy}</TableCell>
                                <TableCell>{task.dueDate}</TableCell>
                                <TableCell>
                                    <span className={cn(
                                        "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                        task.status === 'Completed' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                                    )}>
                                        {task.status}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default Tasks;
