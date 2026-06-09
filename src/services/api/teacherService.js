// services/api/teacherService.js
import apiClient from './clients/apiClient.js';
import { TEACHER_ENDPOINTS } from './endpoints/teacherEndpoint.js';

export const teacherService = {
  // Get all teachers
  async getAllTeachers() {
    try {
      const teachers = await apiClient.get(TEACHER_ENDPOINTS.GET_ALL);
      console.log('Fetched teachers:', teachers);
      return teachers;
    } catch (error) {
      console.error('Error fetching teachers:', error);
      throw error;
    }
  },

  // Create a new teacher
  async createTeachers(teacherData) {
    try {
      const payload = {
        username: teacherData.username,
        email: teacherData.email,
        phone: teacherData.phone,
        password: teacherData.password,
        subject: teacherData.subject || 0,
        designation: teacherData.designation,
        madrasahid: teacherData.madrasahid
      };

      console.log('Creating teacher:', payload);
      const newTeacher = await apiClient.post(TEACHER_ENDPOINTS.CREATE, payload);
      return newTeacher;
    } catch (error) {
      console.error('Error creating teacher:', error);
      throw error;
    }
  },

  // Get teacher by ID
  async getTeacherById(id) {
    try {
      const teacher = await apiClient.get(TEACHER_ENDPOINTS.GET_BY_ID(id));
      return teacher;
    } catch (error) {
      console.error('Error fetching teacher by ID:', error);
      throw error;
    }
  },

  // Update teacher
  async updateTeacher(id, teacherData) {
    try {
      const payload = {
        username: teacherData.username,
        email: teacherData.email,
        phone: teacherData.phone,
        password: teacherData.password,
        subject: teacherData.subject,
        designation: teacherData.designation,
      };

      console.log('Updating teacher:', payload);
      const updatedTeacher = await apiClient.put(TEACHER_ENDPOINTS.UPDATE(id), payload);
      return updatedTeacher;
    } catch (error) {
      console.error('Error updating teacher:', error);
      throw error;
    }
  },

  // Delete teacher
  async deleteTeacher(id) {
    try {
      await apiClient.delete(TEACHER_ENDPOINTS.DELETE(id));
      console.log('Teacher deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting teacher:', error);
      throw error;
    }
  }
};