// services/api/endpoints/attednaceEndpoints.js
export const ATTENDANCE_ENDPOINTS = {
  GET_ALL: '/attendance',
  CREATE: '/attendance',
  GET_BY_ID: (id) => `/attendance/${id}`,
  UPDATE: (id) => `/attendance/${id}`,
  DELETE: (id) => `/attendance/${id}`,
};