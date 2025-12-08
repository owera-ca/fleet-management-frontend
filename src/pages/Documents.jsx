import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { FileText, Upload, Download, Trash2 } from 'lucide-react';

const Documents = () => {
    const [documents, setDocuments] = useState([
        { id: 1, name: 'Driving License.pdf', type: 'License', uploadDate: '2023-01-15', size: '2.4 MB' },
        { id: 2, name: 'Insurance Policy 2023.pdf', type: 'Insurance', uploadDate: '2023-01-20', size: '1.8 MB' },
        { id: 3, name: 'Passport Copy.jpg', type: 'ID', uploadDate: '2022-11-05', size: '3.1 MB' },
    ]);

    const handleUpload = () => {
        // Placeholder for upload logic
        const newDoc = {
            id: documents.length + 1,
            name: `Document_${documents.length + 1}.pdf`,
            type: 'Other',
            uploadDate: new Date().toISOString().split('T')[0],
            size: '0.5 MB'
        };
        setDocuments([...documents, newDoc]);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
                <Button onClick={handleUpload}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                </Button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Document Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Upload Date</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {documents.map((doc) => (
                            <TableRow key={doc.id}>
                                <TableCell className="font-medium text-gray-900 flex items-center">
                                    <FileText className="w-4 h-4 mr-2 text-gray-500" />
                                    {doc.name}
                                </TableCell>
                                <TableCell>{doc.type}</TableCell>
                                <TableCell>{doc.uploadDate}</TableCell>
                                <TableCell>{doc.size}</TableCell>
                                <TableCell>
                                    <div className="flex space-x-2">
                                        <button className="text-blue-600 hover:text-blue-800">
                                            <Download className="w-4 h-4" />
                                        </button>
                                        <button className="text-red-600 hover:text-red-800">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default Documents;
