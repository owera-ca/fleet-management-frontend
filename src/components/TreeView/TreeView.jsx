import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import OrgNode from './OrgNode';
import { treeViewApi } from './TreeView.api';
import { Dialog } from '../ui/Dialog';
import { Input } from '../ui/Input';

const TreeView = () => {
    const [treeData, setTreeData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedNodeId, setSelectedNodeId] = useState(null);

    // Dialog State
    const [dialogConfig, setDialogConfig] = useState({
        isOpen: false,
        type: null, // 'add', 'edit', 'delete'
        node: null,
        inputValue: '',
        title: '',
        submitText: 'Submit',
        cancelText: 'Cancel',
        description: null
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await treeViewApi.getOrgNodes();

            const normalizedData = Array.isArray(data) ? data : [];
            const isFlat = normalizedData.length > 0 && !normalizedData[0].children;

            if (isFlat) {
                setTreeData(buildTree(normalizedData));
            } else {
                setTreeData(normalizedData);
            }
            setError(null);
        } catch (err) {
            console.error("Failed to load organization tree:", err);
            setError("Failed to load organization tree.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const buildTree = (items) => {
        const rootItems = [];
        const lookup = {};

        for (const item of items) {
            lookup[item.id] = { ...item, children: [] };
        }

        for (const item of items) {
            if (item.parent_id) {
                if (lookup[item.parent_id]) {
                    lookup[item.parent_id].children.push(lookup[item.id]);
                } else {
                    rootItems.push(lookup[item.id]);
                }
            } else {
                rootItems.push(lookup[item.id]);
            }
        }
        return rootItems;
    };

    const handleNodeSelect = (node) => {
        setSelectedNodeId(node.id);
    };

    // Open Dialog Handlers
    const handleAddNode = (parentNode) => {
        setDialogConfig({
            isOpen: true,
            type: 'add',
            node: parentNode,
            inputValue: '',
            title: parentNode ? `Add Child to ${parentNode.name}` : 'Add Root Node',
            submitText: 'Add',
            cancelText: 'Cancel'
        });
    };

    const handleEditNode = (node) => {
        setDialogConfig({
            isOpen: true,
            type: 'edit',
            node: node,
            inputValue: node.name,
            title: `Edit ${node.name}`,
            submitText: 'Save',
            cancelText: 'Cancel'
        });
    };

    const handleDeleteNode = (node) => {
        setDialogConfig({
            isOpen: true,
            type: 'delete',
            node: node,
            inputValue: '',
            title: `Delete ${node.name}`,
            submitText: 'Delete',
            cancelText: 'Cancel',
            description: `Are you sure you want to delete "${node.name}"? This action cannot be undone.`
        });
    };

    const closeDialog = () => {
        setDialogConfig(prev => ({ ...prev, isOpen: false }));
    };

    const handleDialogSubmit = async () => {
        const { type, node, inputValue } = dialogConfig;

        try {
            if (type === 'add') {
                if (!inputValue.trim()) return;
                await treeViewApi.createOrgNode({
                    name: inputValue,
                    parent_id: node ? node.id : null
                });
            } else if (type === 'edit') {
                if (!inputValue.trim()) return;
                await treeViewApi.updateOrgNode(node.id, { name: inputValue });
            } else if (type === 'delete') {
                await treeViewApi.deleteOrgNode(node.id);
                if (selectedNodeId === node.id) setSelectedNodeId(null);
            }
            fetchData();
            closeDialog();
        } catch (err) {
            console.error(`Failed to ${type} node:`, err);
            // Ideally trigger a toast here
            alert(`Failed to ${type} node.`);
        }
    };

    if (loading && treeData.length === 0) {
        return <div className="p-4 text-gray-500">Loading directory...</div>;
    }

    if (error && treeData.length === 0) {
        return (
            <div className="p-4 text-red-500">
                {error}
                <button onClick={fetchData} className="ml-2 underline">Retry</button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 max-w-md relative">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Organization Structure</h2>
                <button
                    onClick={() => handleAddNode(null)}
                    className="p-1 hover:bg-gray-100 rounded text-blue-600"
                    title="Add Root Node"
                >
                    <Plus size={18} />
                </button>
            </div>

            <div className="space-y-1">
                {treeData.length === 0 ? (
                    <div className="text-gray-400 text-sm italic p-2">No organization nodes found.</div>
                ) : (
                    treeData.map((node) => (
                        <OrgNode
                            key={node.id}
                            node={node}
                            onSelect={handleNodeSelect}
                            selectedId={selectedNodeId}
                            onAdd={handleAddNode}
                            onEdit={handleEditNode}
                            onDelete={handleDeleteNode}
                        />
                    ))
                )}
            </div>

            <Dialog
                isOpen={dialogConfig.isOpen}
                onClose={closeDialog}
                title={dialogConfig.title}
                onSubmit={handleDialogSubmit}
                submitText={dialogConfig.submitText}
                cancelText={dialogConfig.cancelText}
            >
                {dialogConfig.type === 'delete' ? (
                    <p className="text-gray-600">
                        {dialogConfig.description}
                    </p>
                ) : (
                    <div className="space-y-2">
                        <label htmlFor="nodeName" className="text-sm font-medium text-gray-700">
                            Name
                        </label>
                        <Input
                            id="nodeName"
                            value={dialogConfig.inputValue}
                            onChange={(e) => setDialogConfig(prev => ({ ...prev, inputValue: e.target.value }))}
                            placeholder="Enter node name"
                            autoFocus
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    handleDialogSubmit();
                                }
                            }}
                        />
                    </div>
                )}
            </Dialog>
        </div>
    );
};

export default TreeView;
