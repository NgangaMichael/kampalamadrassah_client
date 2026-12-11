import axios from 'axios';
import apiClient from './clients/apiClient.js';
import { STUDENT_ENDPOINTS } from './endpoints/studentEndpoints.js';

export const studentService = {
  // Get all students
  async getAllStudents() {
    try {
      const students = await apiClient.get(STUDENT_ENDPOINTS.GET_ALL);
      console.log('Fetched students:', students);
      return students;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  // Create a new student
  async createStudent(studentData) {
    try {
      const payload = {
        name: studentData.name,
        age: studentData.age,
        dob: studentData.dob || null,       // ✅ Added Date of Birth
        doadm: studentData.doadm || null,   // ✅ Added Date of Admission
        gender: studentData.gender,
        grade: studentData.grade || null,
        parent: studentData.parent || null,
        parent2: studentData.parent2 || null,
        clas: studentData.clas || null,
        year: studentData.year,
        term: studentData.term,
        madrasahid: studentData.madrasahid
      };

      console.log('Creating student:', payload);
      const newStudent = await apiClient.post(STUDENT_ENDPOINTS.CREATE, payload);
      return newStudent;
    } catch (error) {
      console.error('Error creating student:', error);
      throw error;
    }
  },

  // Get student by ID
  async getStudentById(id) {
    try {
      const student = await apiClient.get(STUDENT_ENDPOINTS.GET_BY_ID(id));
      return student;
    } catch (error) {
      console.error('Error fetching student by ID:', error);
      throw error;
    }
  },

  // Update student
  async updateStudent(id, studentData) {
    try {
      const payload = {
        name: studentData.name,
        age: studentData.age,
        dob: studentData.dob || null,       // ✅ Added Date of Birth
        doadm: studentData.doadm || null,   // ✅ Added Date of Admission
        gender: studentData.gender,
        grade: studentData.grade,
        parent: studentData.parent,
        parent2: studentData.parent2 || null,
        clas: studentData.clas,
        year: studentData.year,
        term: studentData.term
      };

      console.log('Updating student:', payload);
      const updatedStudent = await apiClient.put(STUDENT_ENDPOINTS.UPDATE(id), payload);
      return updatedStudent;
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  },

  // Delete student
  async deleteStudent(id) {
    try {
      await apiClient.delete(STUDENT_ENDPOINTS.DELETE(id));
      console.log('Student deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  },

  // End term for all students
  async endTermForAllStudents() {
    try {
      const res = await apiClient.put(STUDENT_ENDPOINTS.END_TERM);
      return res;
    } catch (error) {
      console.error("Error ending term:", error);
      throw error;
    }
  },

  // End year for all students
  async endYearForAllStudents() {
    console.log("Calling endYearForAllStudents");
    try {
      const res = await apiClient.put(STUDENT_ENDPOINTS.END_YEAR);
      return res;
    } catch (error) {
      console.error("Error ending year:", error);
      throw error;
    }
  },

  async uploadStudents(formData) {
    try {
      console.log('=== FRONTEND PAYLOAD INSPECTION ===');
      for (let [key, value] of formData.entries()) {
        if (value instanceof File) {
          console.log(`Key: "${key}" -> File Name: "${value.name}", Size: ${value.size} bytes, Type: "${value.type}"`);
        } else {
          console.log(`Key: "${key}" -> Value: "${value}"`);
        }
      }
      console.log('====================================');

      const response = await axios.post('http://localhost:8080/api/students/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log('Direct Upload Server Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error uploading bulk students via direct channel:', error);
      throw error;
    }
  },
};