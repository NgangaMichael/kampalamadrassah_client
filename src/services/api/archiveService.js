// services/api/archiveService.js
import apiClient from './clients/apiClient.js';
import { ARCHIVE_ENDPOINTS } from './endpoints/archiveEndpoint.js';

export const archiveService = {
  // Get all archives
  async getAllArchives() {
    try {
      const archives = await apiClient.get(ARCHIVE_ENDPOINTS.GET_ALL);
      console.log('Fetched archives:', archives);
      return archives;
    } catch (error) {
      console.error('Error fetching archives:', error);
      throw error;
    }
  },

  // Update archive
  async updateArchive(id) {
    try {
      const updatedArchive = await apiClient.put(ARCHIVE_ENDPOINTS.UPDATE(id));
      return updatedArchive;
    } catch (error) {
      console.error('Error Restoring Archive:', error);
      throw error;
    }
  },

  // Delete archive
  async deleteArchive(id) {
    try {
      await apiClient.delete(ARCHIVE_ENDPOINTS.DELETE(id));
      console.log('Archive deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting archive:', error);
      throw error;
    }
  }
};