// services/api/endpoints/scoreEndpoints.js
export const SCORE_ENDPOINTS = {
  GET_ALL: '/scores',
  CREATE: '/scores',
  GET_BY_ID: (id) => `/scores/${id}`,
  UPDATE: (id) => `/scores/${id}`,
  DELETE: (id) => `/scores/${id}`,
};