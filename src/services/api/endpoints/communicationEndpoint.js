// services/api/endpoints/communicationEndpoints.js
export const COMMUNICATION_ENDPOINTS = {
  GET_ALL: '/communications',
  CREATE: '/communications',
  GET_BY_ID: (id) => `/communications/${id}`,
  UPDATE: (id) => `/communications/${id}`,
  DELETE: (id) => `/communications/${id}`,
};