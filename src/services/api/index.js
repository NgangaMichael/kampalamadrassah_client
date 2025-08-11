// services/api/index.js
export { studentService } from './studentService.js';
export { parentService } from './parentService.js';
export { subjectService } from './subjectService.js';
export { teacherService } from './teacherService.js';
export { madrasahService } from './madrasahService.js';
export { schoolfeeService } from './schoolfeeService.js';
export { timetableService } from './timetableService.js';
export { clasService } from './clasService.js';
export { gradeService } from './gradeService.js';
export { archiveService } from './archiveService.js';
export { scoreService } from './scoreService.js';
export { communicationService } from './communicationService.js';
export { expenseService } from './expenseService.js';

export { default as apiClient } from './clients/apiClient.js';
export { STUDENT_ENDPOINTS } from './endpoints/studentEndpoints.js';
export { PARENT_ENDPOINTS } from './endpoints/parentEndpoints.js';
export { SUBJECT_ENDPOINTS } from './endpoints/subjectEndpoint.js';
export { TEACHER_ENDPOINTS } from './endpoints/teacherEndpoint.js';
export { MADRASAH_ENDPOINTS } from './endpoints/madrasahEndpoints.js';
export { SCHOOLFEE_ENDPOINTS } from './endpoints/schoolfeeEndpoints.js';
export { TIMETABLE_ENDPOINTS } from './endpoints/timetableEndpoint.js';
export { CLAS_ENDPOINTS } from './endpoints/clasEndpoints.js';
export { GRADE_ENDPOINTS } from './endpoints/gradeEndpoints.js';
export { ARCHIVE_ENDPOINTS } from './endpoints/archiveEndpoint.js';
export { SCORE_ENDPOINTS } from './endpoints/scoreEndpoints';
export { COMMUNICATION_ENDPOINTS } from './endpoints/communicationEndpoint.js';
export { EXPENSE_ENDPOINTS } from './endpoints/expenseEndpoint.js';