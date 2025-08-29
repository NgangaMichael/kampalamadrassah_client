import { useState, useEffect } from 'react';
import { studentService, attendanceService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

export default function Attendance() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const userid = user?.id;

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await studentService.getAllStudents();
        const attendances = await attendanceService.getAllAttendance()
        setStudents(data);
        console.log('atee......',attendances)

        // Set default status to "Present" for all
        const defaultStatus = {};
        data.forEach((s) => {
          defaultStatus[s.id] = "Present";
        });
        setAttendance(defaultStatus);
      } catch (err) {
        toast.error('Failed to load students');
      }
    };
    fetchStudents();
  }, []);

  // Change attendance for a specific student
  const handleStatusChange = (studentId, value) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: value
    }));
  };

  // Submit all attendance in one go
  const handleSubmit = async () => {
    const confirmed = window.confirm("Are you sure you want to submit today's attendance?");
    if (!confirmed) {
      return; // Stop if user cancels
    }

    try {
      const attendanceData = students.map((s) => ({
        day: date,
        student: s.id,
        clas: s.clas,
        grade: s.grade,
        teacher: userid,
        attendance: attendance[s.id] || "Present",
        madrasahid: madrasahId
      }));

      console.log(attendanceData)

      await attendanceService.createAttendance(attendanceData);
      toast.success('Attendance submitted successfully!');
    } catch (err) {
      toast.error('Error submitting attendance');
    }
  };

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-circle-dot"></i></span> Attendance List
          </h6>
          <p className="my-1">Total Students: <span className="fw-bold">{students.length}</span></p>
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Grade</th>
            <th>Class</th>
            <th>Excused</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Late</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
          students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.gender}</td>
              <td>{student.gradeData.gradename}</td>
              <td>{student.clasData.clas}</td>
              {["Present", "Absent", "Late", "Excused"].map((status) => (
                <td key={status}>
                  <input
                    type="checkbox"
                    name={`attendance-${student.id}`}
                    value={status}
                    checked={attendance[student.id] === status}
                    onChange={() => handleStatusChange(student.id, status, student.grade, student.clas)}
                  />
                </td>
              ))}
              <td>
                <Link to={`/attendancedetails/${student.id}`}>
                  <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                </Link>
              </td>
            </tr>
          ))):(
            <tr>
              <td colSpan="11" className="text-center">
                No Attendance found.
              </td>
            </tr>
          )}
          
        </tbody>
      </table>

      <button onClick={handleSubmit} className="btn btn-primary btn-sm">
        Submit Attendance
      </button>
      <ToastContainer />
    </div>
  );
}
