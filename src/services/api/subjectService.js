// services/api/subjectService.js
import apiClient from './clients/apiClient.js';
import { SUBJECT_ENDPOINTS } from './endpoints/subjectEndpoint';

export const subjectService = {
  // Get all subjects
  async getAllSubjects() {
    try {
      const subjects = await apiClient.get(SUBJECT_ENDPOINTS .GET_ALL);
      console.log('Fetched subjects:', subjects);
      return subjects;
    } catch (error) {
      console.error('Error fetching subjects:', error);
      throw error;
    }
  },

  // Create a new subject
  async createSubjects(subjectData) {
    try {
      const payload = {
        subjectname: subjectData.subjectname,
        teacher: subjectData.teacher,
        clas: subjectData.clas,
        grade: subjectData.grade,
        madrasahid: subjectData.madrasahid
      };

      console.log('Creating subject:', payload);
      const newSubject = await apiClient.post(SUBJECT_ENDPOINTS .CREATE, payload);
      return newSubject;
    } catch (error) {
      console.error('Error creating subject:', error);
      throw error;
    }
  },

  // Get subject by ID
  async getSubjectById(id) {
    try {
      const subject = await apiClient.get(SUBJECT_ENDPOINTS .GET_BY_ID(id));
      return subject;
    } catch (error) {
      console.error('Error fetching subject by ID:', error);
      throw error;
    }
  },

  // Update subject
  async updateSubject(id,subjectData) {
    try {
      const payload = {
        subjectname: subjectData.subjectname,
        teacher: subjectData.teacher,
        clas: subjectData.clas,
        grade: subjectData.grade
      };

      console.log('Updating subject:', payload);
      const updatedSubject = await apiClient.put(SUBJECT_ENDPOINTS .UPDATE(id), payload);
      return updatedSubject;
    } catch (error) {
      console.error('Error updating subject:', error);
      throw error;
    }
  },

  // Delete subject
  async deleteSubject(id) {
    try {
      await apiClient.delete(SUBJECT_ENDPOINTS .DELETE(id));
      console.log('Subject deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting subject:', error);
      throw error;
    }
  }
};