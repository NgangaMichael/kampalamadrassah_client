// services/api/attendanceService.js
import apiClient from './clients/apiClient.js';
import { ATTENDANCE_ENDPOINTS } from './endpoints/attendanceEndpoint.js';

export const attendanceService = {
  // Get all attednance
  async getAllAttendance() {
    try {
      const attednance = await apiClient.get(ATTENDANCE_ENDPOINTS.GET_ALL);
      console.log('Fetched attednance:', attednance);
      return attednance;
    } catch (error) {
      console.error('Error fetching attednance:', error);
      throw error;
    }
  },

  // Create a new attednance
  async createAttendance(attendanceData) {
    try {
      // Send as one request — no for loop
      const response = await apiClient.post(ATTENDANCE_ENDPOINTS.CREATE, attendanceData);
      return response;
    } catch (error) {
      console.error('Error creating attendance:', error);
      throw error;
    }
  },

  // Get attednance by ID
  async getAttendanceById(id) {
    try {
      const attednance = await apiClient.get(ATTENDANCE_ENDPOINTS.GET_BY_ID(id));
      return attednance;
    } catch (error) {
      console.error('Error fetching attednance by ID:', error);
      throw error;
    }
  },

  // Update attednance
  async updateAttendance(id, attendanceData) {
    try {
      const payload = {
        day: attendanceData.day,
        student: attendanceData.student,
        clas: attendanceData.clas,
        remarks: attendanceData.remarks,
        grade: attendanceData.grade,
        teacher: attendanceData.teacher,
        attendance: attendanceData.attendance,
      };

      console.log('Updating attednance:', payload);
      const updatedGrade = await apiClient.put(ATTENDANCE_ENDPOINTS.UPDATE(id), payload);
      return updatedGrade;
    } catch (error) {
      console.error('Error updating attednance:', error);
      throw error;
    }
  },

  // Delete attednance
  async deleteGrade(id) {
    try {
      await apiClient.delete(ATTENDANCE_ENDPOINTS.DELETE(id));
      console.log('Attendance deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting attednance:', error);
      throw error;
    }
  }
};