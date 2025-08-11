// services/api/schoolService.js
import apiClient from './clients/apiClient.js';
import { SCHOOLFEE_ENDPOINTS } from './endpoints/schoolfeeEndpoints.js';

export const schoolfeeService = {
  // Get all schoolfees
  async getAllSchoolfees() {
    try {
      const schoolfees = await apiClient.get(SCHOOLFEE_ENDPOINTS.GET_ALL);
      console.log('Fetched schoolfees:', schoolfees);
      return schoolfees;
    } catch (error) {
      console.error('Error fetching schoolfees:', error);
      throw error;
    }
  },

  // Create a new schoolfee
  async createSchoolfees(schoolfeeData) {
    try {
      const payload = {
        student:schoolfeeData.student,
        studentId:schoolfeeData.studentId,
        amount: schoolfeeData.amount,
        term: schoolfeeData.term,
        year: schoolfeeData.year,
        parent: schoolfeeData.parent,
        balance: schoolfeeData.balance,
        madrasahid: schoolfeeData.madrasahid
      };

      console.log('Creating schoolfee:', payload);
      const newSchoolfee = await apiClient.post(SCHOOLFEE_ENDPOINTS.CREATE, payload);
      return newSchoolfee;
    } catch (error) {
      console.error('Error creating schoolfee:', error);
      throw error;
    }
  },

  // Get schoolfee by ID
  async getSchoolfeeById(id) {
    try {
      const schoolfee = await apiClient.get(SCHOOLFEE_ENDPOINTS.GET_BY_ID(id));
      return schoolfee;
    } catch (error) {
      console.error('Error fetching schoolfee by ID:', error);
      throw error;
    }
  },

  // Update schoolfee
  async updateSchoolfee(id, schoolfeeData) {
    try {
      const payload = {
        student:schoolfeeData.student,
        amount: schoolfeeData.amount,
        term: schoolfeeData.term,
        year: schoolfeeData.year,
        parent: schoolfeeData.parent,
        balance: schoolfeeData.balance
      };

      console.log('Updating schoolfee:', payload);
      const updatedSchoolfee = await apiClient.put(SCHOOLFEE_ENDPOINTS.UPDATE(id), payload);
      return updatedSchoolfee;
    } catch (error) {
      console.error('Error updating schoolfee:', error);
      throw error;
    }
  },

  // Delete schoolfee
  async deleteSchoolfee(id) {
    try {
      await apiClient.delete(SCHOOLFEE_ENDPOINTS.DELETE(id));
      console.log('Schoolfee deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting schoolfee:', error);
      throw error;
    }
  }
};