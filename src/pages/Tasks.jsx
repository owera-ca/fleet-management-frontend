import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { cn } from '../utils/cn';

const Tasks = () => {
    const tasks = [
        { id: 1, title: 'Review Driver Applications', assignedBy: 'Admin', dueDate: '2023-10-25', status: 'Pending' },
        { id: 2, title: 'Approve Maintenance Request #1023', assignedBy: 'Shop Manager', dueDate: '2023-10-26', status: 'Completed' },
        { id: 3, title: 'Update Insurance Documents', assignedBy: 'Compliance', dueDate: '2023-10-28', status: 'Pending' },
        { id: 4, title: 'Monthly Payroll Check', assignedBy: 'Finance', dueDate: '2023-11-01', status: 'In Progress' },
    ];

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-900">Tasks</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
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
                        {tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium text-gray-900">{task.title}</TableCell>
                                <TableCell>{task.assignedBy}</TableCell>
                                <TableCell>{task.dueDate}</TableCell>
                                <TableCell>
                                    <span className={cn(
                                        "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                        task.status === 'Completed' ? "bg-green-100 text-green-800" :
                                            task.status === 'In Progress' ? "bg-blue-100 text-blue-800" :
                                                "bg-yellow-100 text-yellow-800"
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
