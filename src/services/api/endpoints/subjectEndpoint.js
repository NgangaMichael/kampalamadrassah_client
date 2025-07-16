// services/api/endpoints/subjectEndpoints.js
export const SUBJECT_ENDPOINTS = {
  GET_ALL: '/subjects',
  CREATE: '/subjects',
  GET_BY_ID: (id) => `/subjects/${id}`,
  UPDATE: (id) => `/subjects/${id}`,
  DELETE: (id) => `/subjects/${id}`,
};