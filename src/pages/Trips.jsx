import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';

const tripsData = [
    { id: 'TR-2023-854', from: 'Montreal, QC', to: 'Toronto, ON', date: '2023-11-20', status: 'Completed', distance: '540 km' },
    { id: 'TR-2023-853', from: 'Ottawa, ON', to: 'Montreal, QC', date: '2023-11-18', status: 'Completed', distance: '200 km' },
    { id: 'TR-2023-852', from: 'Toronto, ON', to: 'Detroit, MI', date: '2023-11-15', status: 'Completed', distance: '370 km' },
];

const Trips = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Previous Trips</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Trip ID</TableHead>
                            <TableHead>From</TableHead>
                            <TableHead>To</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Distance</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tripsData.map((trip) => (
                            <TableRow key={trip.id}>
                                <TableCell className="font-medium text-gray-900">{trip.id}</TableCell>
                                <TableCell>{trip.from}</TableCell>
                                <TableCell>{trip.to}</TableCell>
                                <TableCell>{trip.date}</TableCell>
                                <TableCell>{trip.distance}</TableCell>
                                <TableCell>
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                        {trip.status}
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

export default Trips;
