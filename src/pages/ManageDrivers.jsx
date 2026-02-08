import React, { useState } from 'react';
import TreeView from '../components/TreeView/TreeView';

const ManageDrivers = () => {
    const [selectedNode, setSelectedNode] = useState(null);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-900">Manage Drivers</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <TreeView onSelect={setSelectedNode} />
                    </div>
                </div>
                <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    {selectedNode ? (
                        <div>
                            <h2 className="text-xl font-semibold mb-2">Drivers for {selectedNode.name}</h2>
                            <p className="text-gray-500 mb-4">Type: {selectedNode.type}</p>
                            <div className="p-4 bg-gray-50 rounded border border-gray-200 text-center text-gray-500">
                                No drivers found for this node.
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-500">
                            <p>Select an organization node to view drivers.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageDrivers;
