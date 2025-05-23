// services/api/endpoints/studentEndpoints.js
export const STUDENT_ENDPOINTS = {
  GET_ALL: '/students',
  CREATE: '/students',
  GET_BY_ID: (id) => `/students/${id}`,
  UPDATE: (id) => `/students/${id}`,
  DELETE: (id) => `/students/${id}`,
};