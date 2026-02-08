import api from '../../services/api';

export const treeViewApi = {
    getOrgNodes: async () => {
        const response = await api.get('org-node');
        return response.data;
    },

    getOrgNode: async (id) => {
        const response = await api.get(`org-node/${id}`);
        return response.data;
    },

    getOrgNodeChildren: async (id) => {
        const response = await api.get(`org-node/${id}/children`);
        return response.data;
    },

    getOrgNodeAncestors: async (id) => {
        const response = await api.get(`org-node/${id}/ancestors`);
        return response.data;
    },

    getOrgNodeSiblings: async (id) => {
        const response = await api.get(`org-node/${id}/siblings`);
        return response.data;
    },

    getOrgNodesByRoot: async (rootId) => {
        const response = await api.get(`org-node/root/${rootId}`);
        return response.data;
    },

    createOrgNode: async (data) => {
        // data should be { name, parent_id? }
        const response = await api.post('org-node', data);
        return response.data; // The API might return the created node or just status
    },

    updateOrgNode: async (id, data) => {
        // data should be { name }
        const response = await api.put(`org-node/${id}`, data);
        return response.data;
    },

    deleteOrgNode: async (id) => {
        const response = await api.delete(`org-node/${id}`);
        return response.data;
    },
};
