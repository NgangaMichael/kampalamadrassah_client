// services/api/endpoints/clasEndpoints.js
export const CLAS_ENDPOINTS = {
  GET_ALL: '/clases',
  CREATE: '/clases',
  GET_BY_ID: (id) => `/clases/${id}`,
  UPDATE: (id) => `/clases/${id}`,
  DELETE: (id) => `/clases/${id}`,
};