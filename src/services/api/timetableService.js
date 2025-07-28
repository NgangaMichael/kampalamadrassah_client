// services/api/timetableService.js
import apiClient from './clients/apiClient.js';
import { TIMETABLE_ENDPOINTS } from './endpoints/timetableEndpoint.js';

export const timetableService = {
  // Get all timetables
  async getAllTimetables() {
    try {
      const timetables = await apiClient.get(TIMETABLE_ENDPOINTS.GET_ALL);
      console.log('Fetched timetables:', timetables);
      return timetables;
    } catch (error) {
      console.error('Error fetching timetables:', error);
      throw error;
    }
  },

  // Create a new timetable
  async createTimetable(timetableData) {
    try {
      const payload = {
        subject: timetableData.subject,
        clas: timetableData.clas,
        grade: timetableData.grade,
        starttime: timetableData.starttime,
        closetime: timetableData.closetime,
        teacher: timetableData.teacher,
        day: timetableData.day,
        minutes: timetableData.minutes,
        madrasahid: timetableData.madrasahid
      };

      console.log('Creating timetable:', payload);
      const newTimetable = await apiClient.post(TIMETABLE_ENDPOINTS.CREATE, payload);
      return newTimetable;
    } catch (error) {
      console.error('Error creating timetable:', error);
      throw error;
    }
  },

  // Get timetable by ID
  async getTimetableById(id) {
    try {
      const timetable = await apiClient.get(TIMETABLE_ENDPOINTS.GET_BY_ID(id));
      return timetable;
    } catch (error) {
      console.error('Error fetching timetable by ID:', error);
      throw error;
    }
  },

  // Update timetable
  async updateTimetable(id, timetableData) {
    try {
      const payload = {
        subject: timetableData.subject,
        clas: timetableData.clas,
        grade: timetableData.grade,
        starttime: timetableData.starttime,
        closetime: timetableData.closetime,
        teacher: timetableData.teacher,
        day: timetableData.day,
        minutes: timetableData.minutes
      };

      console.log('Updating timetable:', payload);
      const updatedTimetable = await apiClient.put(TIMETABLE_ENDPOINTS.UPDATE(id), payload);
      return updatedTimetable;
    } catch (error) {
      console.error('Error updating timetable:', error);
      throw error;
    }
  },

  // Delete timetable
  async deleteTimetable(id) {
    try {
      await apiClient.delete(TIMETABLE_ENDPOINTS.DELETE(id));
      console.log('Timetable deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting timetable:', error);
      throw error;
    }
  }
};