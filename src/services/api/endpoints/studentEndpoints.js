// services/api/endpoints/studentEndpoints.js
export const STUDENT_ENDPOINTS = {
  GET_ALL: '/students',
  CREATE: '/students',
  GET_BY_ID: (id) => `/students/${id}`,
  UPDATE: (id) => `/students/${id}`,
  DELETE: (id) => `/students/${id}`,

  // ✅ BULK ACTIONS
  END_TERM: '/students/end-term',
  END_YEAR: '/students/end-year',
  BULK_UPLOAD: '/students/import', // 👈 Added this endpoint
};