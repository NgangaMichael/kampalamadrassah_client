// services/api/endpoints/madrasahEndpoints.js
export const MADRASAH_ENDPOINTS = {
  GET_ALL: '/madrasahs',
  CREATE: '/madrasahs',
  GET_BY_ID: (id) => `/madrasahs/${id}`,
  UPDATE: (id) => `/madrasahs/${id}`,
  DELETE: (id) => `/madrasahs/${id}`,
};