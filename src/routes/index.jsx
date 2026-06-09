import { Route, Routes } from 'react-router-dom';
import Auth from '../auth/Auth';
import Loginpage from '../pages/Login';
import Notfound from '../pages/Notfoundpage';
import MainLayout from '../components/layout/MainLayout';

import Dashboard from '../pages/dashboard/Dashboard';
import Students from '../pages/students/Students';
import Parents from '../pages/parents/Parent';
import Teachers from '../pages/teachers/Teachers';
import Subjects from '../pages/subjects/Subject';
import Timetables from '../pages/timetable/Timetable';
import Schoolfees from '../pages/schoolfees/Schoolfees';
import Grade from '../pages/grades/Grade';
import Clas from '../pages/clases/Clas';
import Score from '../pages/scores/Score';
import Madrasah from '../pages/madrasah/Madrasah';
import Archive from '../pages/archive/Archive';
import Communication from '../pages/communication/Communication';
import Attendance from '../pages/attenadance/Attendance';
import Expenses from '../pages/schoolfees/Expenses';
import Income from '../pages/schoolfees/Income';
import AttendanceDetails from '../pages/attenadance/AttendanceDetails';
import ClasDetails from '../pages/clases/ClasDetails';
import GradeDetails from '../pages/grades/GradeDetails';
import SubjectDetails from '../pages/subjects/SubjectDetails';
import ParentDetail from '../pages/parents/ParentDetail';
import ScoreDetails from '../pages/scores/ScoreDetails';
import TeacherDetails from '../pages/teachers/TeacherDetails';
import StudentDetails from '../pages/students/StudentDetails';
import SchoolfeeDetails from '../pages/schoolfees/SchoolfeeDetails';
import Settings from '../pages/settings/Settings';
import Report from '../pages/reports/Report';
import Incomereport from '../pages/reports/Incomereport';
import Expensereport from '../pages/reports/Expensereport';

const AppRoutes = () => {
  return (
    <Routes>
      <Route exact path="/" element={<Loginpage />} />

      {/* Protected layout wrapper */}
      <Route path="/" element={<Auth><MainLayout /></Auth>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="parents" element={<Parents />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="subjects" element={<Subjects />} />
        <Route path="timetable" element={<Timetables />} />
        <Route path="fees" element={<Schoolfees />} />
        <Route path="grade" element={<Grade />} />
        <Route path="clas" element={<Clas />} />
        <Route path="scores" element={<Score />} />
        <Route path="madrasah" element={<Madrasah />} />
        <Route path="archive" element={<Archive />} />
        <Route path="communication" element={<Communication />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="settings" element={<Settings />} />
        <Route path="reports" element={<Report />} />
        <Route path="incomereport" element={<Incomereport />} />
        <Route path="expensereport" element={<Expensereport />} />
        <Route path="income" element={<Income />} />
        <Route path="attendancedetails/:id" element={<AttendanceDetails />} />
        <Route path="clasdetails/:id" element={<ClasDetails />} />
        <Route path="gradedetails/:id" element={<GradeDetails />} />
        <Route path="subjectdetails/:id" element={<SubjectDetails />} />
        <Route path="parentdetails/:id" element={<ParentDetail />} />
        <Route path="scoredetails/:id" element={<ScoreDetails />} />
        <Route path="teacherdetails/:id" element={<TeacherDetails />} />
        <Route path="studentdetails/:id" element={<StudentDetails />} />
        <Route path="schoolfeedetails/:id" element={<SchoolfeeDetails />} />
      </Route>

      <Route path="*" element={<Notfound />} />
    </Routes>
  );
};

export default AppRoutes;
