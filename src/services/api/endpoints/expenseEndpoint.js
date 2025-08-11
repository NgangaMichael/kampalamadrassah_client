// services/api/endpoints/expenseEndpoints.js
export const EXPENSE_ENDPOINTS = {
  GET_ALL: '/expenses',
  CREATE: '/expenses',
  GET_BY_ID: (id) => `/expenses/${id}`,
  UPDATE: (id) => `/expenses/${id}`,
  DELETE: (id) => `/expenses/${id}`,
};