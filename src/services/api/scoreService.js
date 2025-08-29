// services/api/scoreService.js
import apiClient from './clients/apiClient.js';
import { SCORE_ENDPOINTS } from './endpoints/scoreEndpoints.js';

export const scoreService = {
  // Get all scores
  async getAllScores() {
    try {
      const scores = await apiClient.get(SCORE_ENDPOINTS.GET_ALL);
      console.log('Fetched scores:', scores);
      return scores;
    } catch (error) {
      console.error('Error fetching scores:', error);
      throw error;
    }
  },

  // Create a new score
  async createScores(scoreData) {
    try {
      const payload = {
        student: scoreData.student,
        subject: scoreData.subject,
        grade: scoreData.grade,
        clas: scoreData.clas,
        marks: scoreData.marks,
        term: scoreData.term,
        remarks: scoreData.remarks,
        madrasahid: scoreData.madrasahid
      };

      console.log('Creating score:', payload);
      const newScore = await apiClient.post(SCORE_ENDPOINTS.CREATE, payload);
      return newScore;
    } catch (error) {
      console.error('Error creating score:', error);
      throw error;
    }
  },

  // Get score by ID
  async getScoreById(id) {
    try {
      const score = await apiClient.get(SCORE_ENDPOINTS.GET_BY_ID(id));
      return score;
    } catch (error) {
      console.error('Error fetching score by ID:', error);
      throw error;
    }
  },

  // Update score
  async updateScore(id, scoreData) {
    try {
      const payload = {
        student: scoreData.student,
        subject: scoreData.subject,
        grade: scoreData.grade,
        clas: scoreData.clas,
        marks: scoreData.marks,
        term: scoreData.term,
        remarks: scoreData.remarks
      };

      console.log('Updating score:', payload);
      const updatedScore = await apiClient.put(SCORE_ENDPOINTS.UPDATE(id), payload);
      return updatedScore;
    } catch (error) {
      console.error('Error updating score:', error);
      throw error;
    }
  },

  // Delete score
  async deleteScore(id) {
    try {
      await apiClient.delete(SCORE_ENDPOINTS.DELETE(id));
      console.log('Score deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting score:', error);
      throw error;
    }
  }
};