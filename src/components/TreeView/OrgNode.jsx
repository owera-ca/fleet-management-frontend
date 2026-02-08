import React, { useState } from 'react';
import { ChevronRight, ChevronDown, User, Users, Building, Folder, Plus, Edit2, Trash2 } from 'lucide-react';

const NODE_TYPES = {
    DEPARTMENT: 'DEPARTMENT',
    TEAM: 'TEAM',
    INDIVIDUAL: 'INDIVIDUAL',
};

const OrgNode = ({ node, depth = 0, onSelect, selectedId, onAdd, onEdit, onDelete }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const hasChildren = node.children && node.children.length > 0;

    const handleToggle = (e) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded);
    };

    const handleSelect = (e) => {
        e.stopPropagation();
        if (onSelect) {
            onSelect(node);
        }
    };

    const handleAddClick = (e) => {
        e.stopPropagation();
        if (onAdd) onAdd(node);
    };

    const handleEditClick = (e) => {
        e.stopPropagation();
        if (onEdit) onEdit(node);
    };

    const handleDeleteClick = (e) => {
        e.stopPropagation();
        if (onDelete) onDelete(node);
    };

    // Determine icon based on node type or fallback
    const getIcon = () => {
        switch (node.type) {
            case NODE_TYPES.DEPARTMENT:
                return <Building size={16} className="text-blue-500" />;
            case NODE_TYPES.TEAM:
                return <Users size={16} className="text-green-500" />;
            case NODE_TYPES.INDIVIDUAL:
                return <User size={16} className="text-gray-500" />;
            default:
                return <Folder size={16} className="text-yellow-500" />;
        }
    };

    return (
        <div className="select-none">
            <div
                className={`group flex items-center py-1 px-2 cursor-pointer hover:bg-gray-100 rounded transition-colors ${selectedId === node.id ? 'bg-blue-50 border border-blue-200' : ''
                    }`}
                style={{ paddingLeft: `${depth * 20 + 8}px` }}
                onClick={handleSelect}
            >
                <div
                    className={`flex items-center justify-center w-6 h-6 mr-1 rounded hover:bg-gray-200 transition-colors ${hasChildren ? 'visible' : 'invisible'
                        }`}
                    onClick={handleToggle}
                >
                    {hasChildren && (
                        isExpanded ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />
                    )}
                </div>

                <div className="mr-2">
                    {getIcon()}
                </div>

                <span className={`text-sm ${selectedId === node.id ? 'font-medium text-blue-700' : 'text-gray-700'}`}>
                    {node.name}
                </span>

                <div className="ml-auto flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={handleAddClick}
                        className="p-1 text-gray-400 hover:text-green-600 rounded hover:bg-green-50"
                        title="Add Child"
                    >
                        <Plus size={14} />
                    </button>
                    <button
                        onClick={handleEditClick}
                        className="p-1 text-gray-400 hover:text-blue-600 rounded hover:bg-blue-50"
                        title="Edit Node"
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        onClick={handleDeleteClick}
                        className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50"
                        title="Delete Node"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            {hasChildren && isExpanded && (
                <div>
                    {node.children.map((child) => (
                        <OrgNode
                            key={child.id}
                            node={child}
                            depth={depth + 1}
                            onSelect={onSelect}
                            selectedId={selectedId}
                            onAdd={onAdd}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrgNode;
