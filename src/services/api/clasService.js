// services/api/clasService.js
import apiClient from './clients/apiClient.js';
import { CLAS_ENDPOINTS } from './endpoints/clasEndpoints.js';

export const clasService = {
  // Get all clases
  async getAllClases() {
    try {
      const clases = await apiClient.get(CLAS_ENDPOINTS.GET_ALL);
      console.log('Fetched clases:', clases);
      return clases;
    } catch (error) {
      console.error('Error fetching clases:', error);
      throw error;
    }
  },

  // Create a new clas
  async createClases(clasData) {
    try {
      const payload = {
        clas: clasData.clas,
        grade: clasData.grade,
        classteacher: clasData.classteacher,
        madrasahid: clasData.madrasahid
    };

      console.log('Creating clas:', payload);
      const newClas = await apiClient.post(CLAS_ENDPOINTS.CREATE, payload);
      return newClas;
    } catch (error) {
      console.error('Error creating clas:', error);
      throw error;
    }
  },

  // Get clas by ID
  async getClasById(id) {
    try {
      const clas = await apiClient.get(CLAS_ENDPOINTS.GET_BY_ID(id));
      return clas;
    } catch (error) {
      console.error('Error fetching clas by ID:', error);
      throw error;
    }
  },

  // Update clas
  async updateClas(id, clasData) {
    try {
      const payload = {
        clas: clasData.clas,
        grade: clasData.grade,
        classteacher: clasData.classteacher,
      };

      console.log('Updating clas:', payload);
      const updatedClas = await apiClient.put(CLAS_ENDPOINTS.UPDATE(id), payload);
      return updatedClas;
    } catch (error) {
      console.error('Error updating clas:', error);
      throw error;
    }
  },

  // soft delete 
  async softdelete(id, data) {
    console.log('ndio iyo', data, id)
    try {
      const softdeleteClas = await apiClient.put(CLAS_ENDPOINTS.UPDATE(id), data);
      return softdeleteClas;
    } catch (error) {
      console.error('Error updating clas:', error);
      throw error;
    }
  },

  // Delete clas
  async deleteClas(id) {
    try {
      await apiClient.delete(CLAS_ENDPOINTS.DELETE(id));
      console.log('Clas deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting clas:', error);
      throw error;
    }
  }
};