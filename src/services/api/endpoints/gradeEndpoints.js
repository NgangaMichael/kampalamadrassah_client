// services/api/endpoints/gradeEndpoints.js
export const GRADE_ENDPOINTS = {
  GET_ALL: '/grades',
  CREATE: '/grades',
  GET_BY_ID: (id) => `/grades/${id}`,
  UPDATE: (id) => `/grades/${id}`,
  DELETE: (id) => `/grades/${id}`,
};