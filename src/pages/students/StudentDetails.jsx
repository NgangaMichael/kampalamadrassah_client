import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print"; // 👈 Added
import { scoreService, timetableService, studentService, attendanceService } from "../../services/api"; 
import { useAuth } from '../../context/AuthContext';
import { ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import TimetableChart from '../../components/TimetableChart';
import { StudentLogReport } from '../../components/StudentLogReport'; // 👈 Added

export default function StudentDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [studentDetails, setStudentDetails] = useState(null);
  const [scores, setScores] = useState([]);
  const [timetables, setTimetables] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // State for Student Log Modal & Remarks
  const [showLogModal, setShowLogModal] = useState(false);
  const [generalRemarks, setGeneralRemarks] = useState("");

  // Ref for PDF Print Component
  const printRef = useRef(); // 👈 Added

  const totalBands = scores.length;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let data = await scoreService.getAllScores();
        let scoreData = data.filter((rec) => String(rec.student) === String(id));
        setScores(scoreData);

        const timetableData = await timetableService.getAllTimetables();
        setTimetables(timetableData);

        if (studentService?.getStudentById) {
          const profile = await studentService.getStudentById(id);
          setStudentDetails(profile);
        }

        if (attendanceService?.getAllAttendance) {
          const allAttendance = await attendanceService.getAllAttendance();
          const studentAttendance = allAttendance.filter((rec) => String(rec.student) === String(id));
          setAttendances(studentAttendance);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const filteredScores = scores.filter((s) =>
    s.scoreData?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalMarks = filteredScores.reduce((sum, s) => sum + Number(s.marks || 0), 0);
  const meanGrade = filteredScores.length ? (totalMarks / filteredScores.length).toFixed(2) : 0;

  const studentInfo = studentDetails || scores[0]?.scoreData || {};
  const parentInfo = studentDetails?.parentData || studentInfo.parentData || {};

  const parentName = parentInfo.username || 'N/A';
  const parentUsername = parentInfo.username || 'N/A';
  const parentEmail = parentInfo.email || 'N/A';
  const parentPhone = parentInfo.phone || 'N/A';
  const parentRelation = parentInfo.relationshiptostudent || 'N/A';

  // Attendance stats
  const totalAttendanceRecords = attendances.length;
  const presentCount = attendances.filter(a => a.attendance?.includes("Present")).length;
  const absentCount = attendances.filter(a => a.attendance?.includes("Absent")).length;
  const lateCount = attendances.filter(a => a.attendance?.includes("Late")).length;
  const excusedCount = attendances.filter(a => a.attendance?.includes("Excused")).length;
  const attendanceRate = totalAttendanceRecords 
    ? ((presentCount / totalAttendanceRecords) * 100).toFixed(1) 
    : 0;

  // React-to-print Trigger Hook
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Student_Report_${studentInfo.name || id}`,
  });

  return (
    <div>     
      {/* Off-screen Printable Report Component */}
      <StudentLogReport 
        ref={printRef}
        studentInfo={studentInfo}
        parentInfo={parentInfo}
        attendances={attendances}
        attendanceStats={{
          totalAttendanceRecords,
          presentCount,
          absentCount,
          lateCount,
          excusedCount,
          attendanceRate
        }}
        scores={scores}
        generalRemarks={generalRemarks}
      />

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-circle-dot"></i></span> Results For Student: {studentInfo.name || ''}
          </h6>

          <button 
            className="btn btn-sm btn-primary float-end mx-1"
            onClick={() => setShowLogModal(true)}
          >
            <i className="fa-solid fa-file-pdf me-1"></i> Student Log
          </button>

          <Link to={`/schoolfeedetails/${id}`}>
            <button className="btn btn-sm btn-light float-end mx-1">Fee statements</button>
          </Link>

          <Link to={`/attendancedetails/${id}`}>
            <button className="btn btn-sm btn-light float-end mx-1">Student Attendance</button>
          </Link>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div>
            <p className="my-1">Total number of Subjects: <span className="fw-bold">{totalBands}</span></p>
            <p className="my-1">Mean Grade: <span className="fw-bold">{meanGrade}</span></p>
          </div>
        </div>
      </div>

      <div className="card card1 mt-3">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-calendar-days"></i></span> Student Timetable
          </h6>
        </div>
      </div>

      {loading && <div className="text-center my-3">Loading timetable...</div>}
      
      <TimetableChart timetables={timetables} />

      <hr />

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-chart-line"></i></span> Academic Results
          </h6>
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Grade</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Remarks</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredScores.length > 0 ? (
            filteredScores.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.scoreData?.name}</td>
                <td>{s.subjectData?.subjectname}</td>
                <td>{s.gradeData?.gradename}</td>
                <td>{s.clasData?.clas}</td>
                <td>{s.marks}</td>
                <td>{s.remarks?.substring(0, 20)}{s.remarks?.length > 20 && '...'}</td>
                <td>{new Date(s.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">No Results found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Student Log Modal */}
      {showLogModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header d-print-none">
                <h5 className="modal-title">Student Comprehensive Profile & Academic Log</h5>
                <button type="button" className="btn-close" onClick={() => setShowLogModal(false)}></button>
              </div>

              <div className="modal-body">
                <div className="text-center mb-4">
                  <h3 className="fw-bold text-uppercase">Student Academic & Personal Log</h3>
                  <p className="text-muted small">Generated on: {new Date().toLocaleDateString()}</p>
                </div>

                {/* Section 1: Personal Information */}
                <div className="card mb-4 border-secondary">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-bold">1. Personal & Admission Details</h6>
                  </div>
                  <div className="card-body">
                    <div className="row g-3">
                      <div className="col-md-6"><strong>Full Name:</strong> {studentInfo.name || 'N/A'}</div>
                      <div className="col-md-6"><strong>Admission / Student ID:</strong> {studentInfo.id || id}</div>
                      <div className="col-md-6"><strong>Class / Stream:</strong> {studentInfo.clasData?.clas || 'N/A'}</div>
                      <div className="col-md-6"><strong>Grade Band:</strong> {studentInfo.gradeData?.gradename || 'N/A'}</div>
                      <div className="col-md-6"><strong>Gender:</strong> {studentInfo.gender || 'N/A'}</div>
                      <div className="col-md-6"><strong>Age:</strong> {studentInfo.age || 'N/A'}</div>
                      <div className="col-md-6"><strong>Parent Name:</strong> {parentName}</div>
                      <div className="col-md-6"><strong>Parent Username:</strong> {parentUsername}</div>
                      <div className="col-md-6"><strong>Parent Email:</strong> {parentEmail}</div>
                      <div className="col-md-6"><strong>Parent Phone:</strong> {parentPhone}</div>
                      <div className="col-md-6"><strong>Relationship to Student:</strong> {parentRelation}</div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Attendance Overview */}
                <div className="card mb-4 border-secondary">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-bold">2. Attendance Summary</h6>
                  </div>
                  <div className="card-body">
                    <div className="row text-center mb-3">
                      <div className="col">
                        <div className="p-2 border rounded bg-light">
                          <span className="d-block text-muted small">Total Days</span>
                          <strong className="fs-5">{totalAttendanceRecords}</strong>
                        </div>
                      </div>
                      <div className="col">
                        <div className="p-2 border rounded bg-light text-success">
                          <span className="d-block text-muted small">Present</span>
                          <strong className="fs-5">{presentCount}</strong>
                        </div>
                      </div>
                      <div className="col">
                        <div className="p-2 border rounded bg-light text-danger">
                          <span className="d-block text-muted small">Absent</span>
                          <strong className="fs-5">{absentCount}</strong>
                        </div>
                      </div>
                      <div className="col">
                        <div className="p-2 border rounded bg-light text-warning">
                          <span className="d-block text-muted small">Late</span>
                          <strong className="fs-5">{lateCount}</strong>
                        </div>
                      </div>
                      <div className="col">
                        <div className="p-2 border rounded bg-light text-info">
                          <span className="d-block text-muted small">Excused</span>
                          <strong className="fs-5">{excusedCount}</strong>
                        </div>
                      </div>
                      <div className="col">
                        <div className="p-2 border rounded bg-light text-primary">
                          <span className="d-block text-muted small">Attendance Rate</span>
                          <strong className="fs-5">{attendanceRate}%</strong>
                        </div>
                      </div>
                    </div>

                    <h6 className="fw-bold mb-2 small text-uppercase">Recent Attendance Log</h6>
                    <table className="table table-bordered table-sm align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Remarks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {attendances.length > 0 ? (
                          attendances.slice(0, 5).map((att) => (
                            <tr key={att.id}>
                              <td>{att.day || new Date(att.createdAt).toLocaleDateString()}</td>
                              <td>{att.attendance}</td>
                              <td>{att.remarks || 'N/A'}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="text-center text-muted">No attendance logs recorded.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section 3: Academic Summary */}
                <div className="card mb-4 border-secondary">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-bold">3. Academic Overview</h6>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6"><strong>Total Subjects Registered:</strong> {totalBands}</div>
                      <div className="col-md-6"><strong>Mean Performance Grade:</strong> <span className="badge bg-secondary text-white fs-6">{meanGrade}</span></div>
                    </div>
                  </div>
                </div>

                {/* Section 4: Performance Table */}
                <h6 className="fw-bold mb-2">4. Subject Breakdowns</h6>
                <table className="table table-bordered table-sm align-middle mb-4">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Subject</th>
                      <th>Class</th>
                      <th>Grade</th>
                      <th>Marks</th>
                      <th>Teacher's Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scores.length > 0 ? (
                      scores.map((s, i) => (
                        <tr key={s.id || i}>
                          <td>{i + 1}</td>
                          <td>{s.subjectData?.subjectname}</td>
                          <td>{s.clasData?.clas}</td>
                          <td>{s.gradeData?.gradename}</td>
                          <td>{s.marks}</td>
                          <td>{s.remarks}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center text-muted">No subject scores recorded.</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Section 5: Unsaved Custom Remarks */}
                <div className="mb-3">
                  <label className="form-label fw-bold">General Principal / Headteacher Remarks (PDF only):</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Type overall remarks here. They will appear on the exported PDF..."
                    value={generalRemarks}
                    onChange={(e) => setGeneralRemarks(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowLogModal(false)}>
                  Close
                </button>
                <button type="button" className="btn btn-success" onClick={handlePrint}>
                  <i className="fa-solid fa-print me-1"></i> Print / Save as PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}