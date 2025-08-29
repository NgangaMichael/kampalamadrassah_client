// services/api/communicationService.js
import apiClient from './clients/apiClient.js';
import { COMMUNICATION_ENDPOINTS } from './endpoints/communicationEndpoint.js';

export const communicationService = {
  // Get all comms
  async getAllComms() {
    try {
      const comms = await apiClient.get(COMMUNICATION_ENDPOINTS.GET_ALL);
      console.log('Fetched comms:', comms);
      return comms;
    } catch (error) {
      console.error('Error fetching comms:', error);
      throw error;
    }
  },

  // Create a new comm
  async createComms(commsData) {
    try {
      const payload = {
        title: commsData.title,
        content: commsData.content,
        type: commsData.type,
        status: commsData.status,
        user: commsData.user,
        madrasahid: commsData.madrasahid,
        deletestatus: commsData.deletestatus
      };

      console.log('Creating comm:', payload);
      const newComm = await apiClient.post(COMMUNICATION_ENDPOINTS.CREATE, payload);
      return newComm;
    } catch (error) {
      console.error('Error creating comm:', error);
      throw error;
    }
  },

  // Get comm by ID
  async getCommsById(id) {
    try {
      const comm = await apiClient.get(COMMUNICATION_ENDPOINTS.GET_BY_ID(id));
      return comm;
    } catch (error) {
      console.error('Error fetching comm by ID:', error);
      throw error;
    }
  },

  // Update comm
  async updateComm(id, commsData) {
    try {
      const payload = {
        title: commsData.title,
        content: commsData.content,
        type: commsData.type,
        status: commsData.status,
        user: commsData.user,
        madrasahid: commsData.madrasahid,
        deletestatus: commsData.deletestatus
      };

      console.log('Updating comm:', payload);
      const updatedComm = await apiClient.put(COMMUNICATION_ENDPOINTS.UPDATE(id), payload);
      return updatedComm;
    } catch (error) {
      console.error('Error updating comm:', error);
      throw error;
    }
  },

  // Delete comm
  async deleteComm(id) {
    try {
      await apiClient.delete(COMMUNICATION_ENDPOINTS.DELETE(id));
      console.log('Comm deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting comm:', error);
      throw error;
    }
  }
};