// services/api/parentService.js
import apiClient from './clients/apiClient.js';
import { PARENT_ENDPOINTS } from './endpoints/parentEndpoints.js';

export const parentService = {
  // Get all parents
  async getAllParents() {
    try {
      const parents = await apiClient.get(PARENT_ENDPOINTS.GET_ALL);
      console.log('Fetched parents:', parents);
      return parents;
    } catch (error) {
      console.error('Error fetching parents:', error);
      throw error;
    }
  },

  // Create a new parent
  async createParents(parentData) {
    try {
      const payload = {
        username: parentData.username,
        email: parentData.email,
        phone: parentData.phone,
        address: parentData.address,
        password: parentData.password,
        relationshiptostudent: parentData.relationshiptostudent,
        madrasahid: parentData.madrasahid
      };

      console.log('Creating parent:', payload);
      const newParent = await apiClient.post(PARENT_ENDPOINTS.CREATE, payload);
      return newParent;
    } catch (error) {
      console.error('Error creating parent:', error);
      throw error;
    }
  },

  // Get parent by ID
  async getParentById(id) {
    try {
      const parent = await apiClient.get(PARENT_ENDPOINTS.GET_BY_ID(id));
      return parent;
    } catch (error) {
      console.error('Error fetching parent by ID:', error);
      throw error;
    }
  },

  // Update parent
  async updateParent(id, parentData) {
    try {
      const payload = {
        username: parentData.username,
        email: parentData.email,
        phone: parentData.phone,
        address: parentData.address,
        password: parentData.password,
        relationshiptostudent: parentData.relationshiptostudent
      };

      console.log('Updating parent:', payload);
      const updatedParent = await apiClient.put(PARENT_ENDPOINTS.UPDATE(id), payload);
      return updatedParent;
    } catch (error) {
      console.error('Error updating parent:', error);
      throw error;
    }
  },

  // Delete parent
  async deleteParent(id) {
    try {
      await apiClient.delete(PARENT_ENDPOINTS.DELETE(id));
      console.log('Parent deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting parent:', error);
      throw error;
    }
  }
};