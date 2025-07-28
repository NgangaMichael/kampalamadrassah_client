// services/api/madrasahervice.js
import apiClient from './clients/apiClient.js';
import { MADRASAH_ENDPOINTS } from './endpoints/madrasahEndpoints.js';

export const madrasahService = {
  // Get all madrasahs
  async getAllMadrasahs() {
    try {
      const madrasahs = await apiClient.get(MADRASAH_ENDPOINTS.GET_ALL);
      console.log('Fetched madrasahs:', madrasahs);
      return madrasahs;
    } catch (error) {
      console.error('Error fetching madrasahs:', error);
      throw error;
    }
  },

  // Create a new madrasah
  async createMadrasahs(madrasahData) {
    try {
      const payload = {
        name: madrasahData.name,
        location: madrasahData.location,
        city: madrasahData.city,
        country: madrasahData.country
      };

      console.log('Creating madrasah:', payload);
      const newMadrasah = await apiClient.post(MADRASAH_ENDPOINTS.CREATE, payload);
      return newMadrasah;
    } catch (error) {
      console.error('Error creating madrasah:', error);
      throw error;
    }
  },

  // Get madrasah by ID
  async getMadrasahById(id) {
    try {
      const madrasah = await apiClient.get(MADRASAH_ENDPOINTS.GET_BY_ID(id));
      return madrasah;
    } catch (error) {
      console.error('Error fetching madrasah by ID:', error);
      throw error;
    }
  },

  // Update madrasah
  async updateMadrasah(id, madrasahData) {
    try {
      const payload = {
        name: madrasahData.name,
        location: madrasahData.location,
        city: madrasahData.city,
        country: madrasahData.country
      };

      console.log('Updating madrasah:', payload);
      const updatedMadrasah = await apiClient.put(MADRASAH_ENDPOINTS.UPDATE(id), payload);
      return updatedMadrasah;
    } catch (error) {
      console.error('Error updating madrasah:', error);
      throw error;
    }
  },

  // Delete madrasah
  async deleteMadrasah(id) {
    try {
      await apiClient.delete(MADRASAH_ENDPOINTS.DELETE(id));
      console.log('Madrasah deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting madrasah:', error);
      throw error;
    }
  }
};