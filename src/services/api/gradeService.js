// services/api/gradeService.js
import apiClient from './clients/apiClient.js';
import { GRADE_ENDPOINTS } from './endpoints/gradeEndpoints.js';

export const gradeService = {
  // Get all grades
  async getAllGrades() {
    try {
      const grades = await apiClient.get(GRADE_ENDPOINTS.GET_ALL);
      console.log('Fetched grades:', grades);
      return grades;
    } catch (error) {
      console.error('Error fetching grades:', error);
      throw error;
    }
  },

  // Create a new grade
  async createGrades(gradeData) {
    try {
      const payload = {
        gradename: gradeData.gradename,
        fees: gradeData.fees,
        madrasahid: gradeData.madrasahid,
      };

      console.log('Creating grade:', payload);
      const newGrade = await apiClient.post(GRADE_ENDPOINTS.CREATE, payload);
      return newGrade;
    } catch (error) {
      console.error('Error creating grade:', error);
      throw error;
    }
  },

  // Get grade by ID
  async getGradeById(id) {
    try {
      const grade = await apiClient.get(GRADE_ENDPOINTS.GET_BY_ID(id));
      return grade;
    } catch (error) {
      console.error('Error fetching grade by ID:', error);
      throw error;
    }
  },

  // Update grade
  async updateGrade(id, gradeData) {
    try {
      const payload = {
        gradename: gradeData.gradename,
        fees: gradeData.fees
      };

      console.log('Updating grade:', payload);
      const updatedGrade = await apiClient.put(GRADE_ENDPOINTS.UPDATE(id), payload);
      return updatedGrade;
    } catch (error) {
      console.error('Error updating grade:', error);
      throw error;
    }
  },

  // Delete grade
  async deleteGrade(id) {
    try {
      await apiClient.delete(GRADE_ENDPOINTS.DELETE(id));
      console.log('Grade deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting grade:', error);
      throw error;
    }
  }
};