// services/api/endpoints/timetableEndpoints.js
export const TIMETABLE_ENDPOINTS = {
  GET_ALL: '/timetables',
  CREATE: '/timetables',
  GET_BY_ID: (id) => `/timetables/${id}`,
  UPDATE: (id) => `/timetables/${id}`,
  DELETE: (id) => `/timetables/${id}`,
};