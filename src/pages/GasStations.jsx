import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';

const stationsData = [
    { id: 1, name: 'Shell Truck Stop', address: '123 Highway 401, Toronto, ON', price: '$1.45/L', amenities: 'Showers, WiFi, Food' },
    { id: 2, name: 'Flying J', address: '456 Service Rd, London, ON', price: '$1.42/L', amenities: 'Showers, Laundry, Scale' },
    { id: 3, name: 'Petro Pass', address: '789 Industrial Blvd, Montreal, QC', price: '$1.48/L', amenities: 'WiFi, Overnight Parking' },
];

const GasStations = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Nearby Approved Gas Stations</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Station Name</TableHead>
                            <TableHead>Address</TableHead>
                            <TableHead>Current Diesel Price</TableHead>
                            <TableHead>Amenities</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {stationsData.map((station) => (
                            <TableRow key={station.id}>
                                <TableCell className="font-medium text-gray-900">{station.name}</TableCell>
                                <TableCell>{station.address}</TableCell>
                                <TableCell className="text-green-600 font-semibold">{station.price}</TableCell>
                                <TableCell>{station.amenities}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default GasStations;
