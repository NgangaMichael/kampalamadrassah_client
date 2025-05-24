// services/api/endpoints/parentEndpoints.js
export const PARENT_ENDPOINTS = {
  GET_ALL: '/parents',
  CREATE: '/parents',
  GET_BY_ID: (id) => `/parents/${id}`,
  UPDATE: (id) => `/parents/${id}`,
  DELETE: (id) => `/parents/${id}`,
};