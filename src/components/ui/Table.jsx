import React from 'react';
import { cn } from '../../utils/cn';

export const Table = ({ children, className }) => {
    return (
        <div className={cn("overflow-x-auto", className)}>
            <table className="min-w-full divide-y divide-gray-200">
                {children}
            </table>
        </div>
    );
};

export const TableHeader = ({ children }) => (
    <thead className="bg-gray-50">
        {children}
    </thead>
);

export const TableBody = ({ children }) => (
    <tbody className="bg-white divide-y divide-gray-200">
        {children}
    </tbody>
);

export const TableRow = ({ children, className }) => (
    <tr className={className}>{children}</tr>
);

export const TableHead = ({ children, className }) => (
    <th
        scope="col"
        className={cn("px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider", className)}
    >
        {children}
    </th>
);

export const TableCell = ({ children, className }) => (
    <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-gray-500", className)}>
        {children}
    </td>
);
