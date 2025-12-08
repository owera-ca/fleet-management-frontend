import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { cn } from '../utils/cn';

const maintenanceData = [
    { id: 1, type: 'Oil Change', status: 'Due Soon', date: '2023-12-15', vehicle: 'Truck #105' },
    { id: 2, type: 'Tire Rotation', status: 'Completed', date: '2023-10-01', vehicle: 'Truck #105' },
    { id: 3, type: 'Brake Inspection', status: 'Completed', date: '2023-09-15', vehicle: 'Truck #105' },
];

const Maintenance = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Maintenance Records</h1>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                <div className="flex">
                    <div className="ml-3">
                        <p className="text-sm text-blue-700">
                            Next scheduled service: <span className="font-bold">Oil Change on Dec 15, 2023</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Service Type</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Vehicle</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {maintenanceData.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="font-medium text-gray-900">{item.type}</TableCell>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>{item.vehicle}</TableCell>
                                <TableCell>
                                    <span className={cn(
                                        "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                                        item.status === 'Completed' ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                                    )}>
                                        {item.status}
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

export default Maintenance;
