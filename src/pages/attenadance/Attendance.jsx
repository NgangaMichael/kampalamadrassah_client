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
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [remarks, setRemarks] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('all');
  const [classes, setClasses] = useState([]);

  useEffect(() => {
  const fetchStudents = async () => {
    try {
      // 1. Fetch Students
      const data = await studentService.getAllStudents();
      setStudents(data);
      setFilteredStudents(data);

      // Extract unique classes safely using optional chaining
      const uniqueClasses = [
        ...new Set(data.map((s) => s.clasData?.clas).filter(Boolean))
      ].sort();
      setClasses(uniqueClasses);

      // Set default status to "Present" for all
      const defaultStatus = {};
      data.forEach((s) => {
        defaultStatus[s.id] = ["Present"];
      });
      setAttendance(defaultStatus);
    } catch (err) {
      console.error('Error loading students:', err);
      toast.error('Failed to load students');
      return; // Stop execution if students fail to load
    }

    // 2. Fetch Attendance independently (won't trigger "Failed to load students" if it fails)
    try {
      const attendances = await attendanceService.getAllAttendance();
      console.log('attendances......', attendances);
    } catch (err) {
      console.error('Error loading existing attendance logs:', err);
      // Optional: separate subtle toast or silent error
    }
  };

  fetchStudents();
}, []);

  // Filter students when class selection changes
  useEffect(() => {
    if (selectedClass === 'all') {
      setFilteredStudents(students);
    } else {
      setFilteredStudents(students.filter(s => s.clasData.clas === selectedClass));
    }
  }, [selectedClass, students]);

  // Handle class filter change
  const handleClassFilter = (e) => {
    setSelectedClass(e.target.value);
  };

  // Handle remarks change
  const handleRemarksChange = (studentId, value) => {
    setRemarks((prev) => ({
      ...prev,
      [studentId]: value
    }));
  };

  // Change attendance for a specific student (min: 1 selection, max: 2 selections)
  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => {
      const currentStatuses = prev[studentId] || [];
      
      if (currentStatuses.includes(status)) {
        // Prevent unchecking if it's the last selected item (enforces MINIMUM of 1)
        if (currentStatuses.length <= 1) {
          toast.warning("At least one attendance status must be selected.");
          return prev;
        }
        // Otherwise, remove the status
        return {
          ...prev,
          [studentId]: currentStatuses.filter((s) => s !== status)
        };
      } else {
        // Prevent selecting if already 2 items are selected (enforces MAXIMUM of 2)
        if (currentStatuses.length >= 2) {
          toast.warning("You can select a maximum of 2 attendance statuses.");
          return prev;
        }
        // Otherwise, add the new status
        return {
          ...prev,
          [studentId]: [...currentStatuses, status]
        };
      }
    });
  };

  // Submit all attendance in one go
  const handleSubmit = async () => {
    const confirmed = window.confirm("Are you sure you want to submit today's attendance?");
    if (!confirmed) {
      return;
    }

    try {
      const attendanceData = students.map((s) => ({
        day: date,
        student: s.id,
        clas: s.clas,
        grade: s.grade,
        term: s.term,
        teacher: userid,
        attendance: (attendance[s.id] || ["Present"]).join(", "), // Join multiple statuses
        remarks: remarks[s.id] || "", // Include remarks
        madrasahid: madrasahId
      }));

      console.log(attendanceData);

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
          <p className="my-1">Total Students: <span className="fw-bold">{filteredStudents.length}</span></p>
          
          {/* Class Filter Dropdown */}
          <div className="mb-3">
            <label htmlFor="classFilter" className="form-label">Filter by Class:</label>
            <select 
              id="classFilter"
              className="form-select form-select-sm" 
              style={{ maxWidth: '200px' }}
              value={selectedClass}
              onChange={handleClassFilter}
            >
              <option value="all">All Classes</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Grade</th>
            <th>Class</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Late</th>
            <th>Excused</th>
            <th>Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                {/* <td>{student.gradeData.gradename}</td> */}
                <td>{student.gradeData?.gradename || 'N/A'}</td>
                <td>{student.clasData?.clas || 'N/A'}</td>
                {["Present", "Absent", "Late", "Excused"].map((status) => (
                  <td key={status}>
                    <input
                      type="checkbox"
                      name={`attendance-${student.id}-${status}`}
                      value={status}
                      checked={(attendance[student.id] || []).includes(status)}
                      onChange={() => handleStatusChange(student.id, status)}
                    />
                  </td>
                ))}
                <td>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Add remarks..."
                    value={remarks[student.id] || ""}
                    onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                    style={{ minWidth: '150px' }}
                  />
                </td>
                <td>
                  <Link to={`/attendancedetails/${student.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="12" className="text-center">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
      <button onClick={handleSubmit} className="btn btn-primary btn-sm">
        Submit Attendance
      </button>
      <ToastContainer />
    </div>
  );
}