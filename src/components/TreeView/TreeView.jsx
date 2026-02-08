import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import OrgNode from './OrgNode';
import { treeViewApi } from './TreeView.api';

const TreeView = () => {
    const [treeData, setTreeData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedNodeId, setSelectedNodeId] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await treeViewApi.getOrgNodes();

            // Handle potential flat list return from API by building tree
            // If data is already nested (has children), use as is.
            // A simple check: if any item has children property, assume tree.
            // If not, and has parent_id (or similar), build tree.
            // For now, let's attempt to normalize.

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

    // Utility to build tree from flat list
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
                    // Parent missing, treat as root or orphan (handling as root for now)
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

    const handleAddNode = async (parentNode) => {
        const name = window.prompt(`Enter name for child of ${parentNode ? parentNode.name : 'Root'}:`);
        if (!name) return;

        try {
            await treeViewApi.createOrgNode({
                name,
                parent_id: parentNode ? parentNode.id : null
            });
            fetchData();
        } catch (err) {
            console.error("Failed to add node:", err);
            alert("Failed to add node. See console for details.");
        }
    };

    const handleEditNode = async (node) => {
        const name = window.prompt("Enter new name:", node.name);
        if (!name || name === node.name) return;

        try {
            await treeViewApi.updateOrgNode(node.id, { name });
            fetchData();
        } catch (err) {
            console.error("Failed to update node:", err);
            alert("Failed to update node.");
        }
    };

    const handleDeleteNode = async (node) => {
        if (!window.confirm(`Are you sure you want to delete ${node.name}?`)) return;

        try {
            await treeViewApi.deleteOrgNode(node.id);
            fetchData();
            if (selectedNodeId === node.id) setSelectedNodeId(null);
        } catch (err) {
            console.error("Failed to delete node:", err);
            alert("Failed to delete node.");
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
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 max-w-md">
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
        </div>
    );
};

export default TreeView;
