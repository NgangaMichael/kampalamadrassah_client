// services/api/endpoints/schoolfeeEndpoints.js
export const SCHOOLFEE_ENDPOINTS = {
  GET_ALL: '/schoolfee',
  CREATE: '/schoolfee',
  GET_BY_ID: (id) => `/schoolfee/${id}`,
  UPDATE: (id) => `/schoolfee/${id}`,
  DELETE: (id) => `/schoolfee/${id}`,
};