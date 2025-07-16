// services/api/endpoints/teacherEndpoints.js
export const TEACHER_ENDPOINTS = {
  GET_ALL: '/users',
  CREATE: '/users',
  GET_BY_ID: (id) => `/users/${id}`,
  UPDATE: (id) => `/users/${id}`,
  DELETE: (id) => `/users/${id}`,
};