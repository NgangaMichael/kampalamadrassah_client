import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { attendanceService } from "../../services/api";
import { ToastContainer, toast } from "react-toastify";

export default function AttendanceDetails() {
  const { id } = useParams();
  const [records, setRecords] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        let data = await attendanceService.getAllAttendance();
        let filtered = data.filter((rec) => String(rec.student) === String(id));

        if (startDate && endDate) {
          filtered = filtered.filter((r) => {
            const day = new Date(r.day);
            return day >= new Date(startDate) && day <= new Date(endDate);
          });
        }

        if (statusFilter) {
          filtered = filtered.filter((r) =>
            r.attendance?.toLowerCase().includes(statusFilter.toLowerCase())
          );
        }

        if (teacherFilter) {
          filtered = filtered.filter((r) =>
            r.teacherData?.username?.toLowerCase().includes(teacherFilter.toLowerCase())
          );
        }

        setRecords(filtered);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAttendance();
  }, [id, startDate, endDate, statusFilter, teacherFilter]);

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-circle-dot"></i></span> Attendance Details for: 
          </h6>

          {/* Filters */}
          <div className="d-flex flex-wrap">
            <div>
              <label>From: </label>
              <input
                className="form-control form-control-sm"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="mx-2">
              <label>To: </label>
              <input
                className="form-control form-control-sm"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="mx-2">
              <label>Status: </label>
              <select
                className="form-control form-control-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All</option>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Late">Late</option>
                <option value="Excused">Excused</option>
              </select>
            </div>
            <div className="mx-2">
              <label>Marked By: </label>
              <input
                className="form-control form-control-sm"
                type="text"
                placeholder="Teacher name"
                value={teacherFilter}
                onChange={(e) => setTeacherFilter(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <hr />
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Class</th>
            <th>Grade</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Marked By</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {records.length > 0 ? (
            records.map((r, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{r.attendanceData?.name}</td>
                <td>{r.attendanceData.clasData.clas}</td>
                <td>{r.attendanceData.gradeData.gradename}</td>
                {/* <td>{r.attendance}</td> */}
                <td
                  className={
                    r.attendance === "Present"
                      ? "text-success fw-bold"
                      : r.attendance === "Absent"
                      ? "text-danger fw-bold"
                      : r.attendance === "Late"
                      ? "text-warning fw-bold"
                      : ""
                  }
                >
                  {r.attendance}
                </td>
                <td>{r.remarks}</td>
                <td>{r.teacherData?.username}</td>
                <td>{r.day}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No attendance records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <ToastContainer />
    </div>
  );
}
