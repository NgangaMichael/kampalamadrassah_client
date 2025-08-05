// services/api/endpoints/archiveEndpoints.js
export const ARCHIVE_ENDPOINTS = {
  GET_ALL: '/archives',
  CREATE: '/archives',
  GET_BY_ID: (id) => `/archives/${id}`,
  UPDATE: (id) => `/archives/${id}`,
  DELETE: (id) => `/archives/${id}`,
};