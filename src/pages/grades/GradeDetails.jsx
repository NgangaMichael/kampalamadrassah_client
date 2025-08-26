import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { clasService } from "../../services/api";
import { ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";

export default function GradeDetails() {
  const { id } = useParams();
  const [records, setRecords] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const fethcClasses = async () => {
      try {
        let data = await clasService.getAllClases();
        let filtered = data.filter((rec) => String(rec.grade) === String(id));

        // ✅ Apply date filter
        if (startDate && endDate) {
          filtered = filtered.filter((r) => {
            const day = new Date(r.createdAt); // using createdAt
            return day >= new Date(startDate) && day <= new Date(endDate);
          });
        }

        setRecords(filtered);
      } catch (err) {
        console.log(err);
      }
    };

    fethcClasses();
  }, [id, startDate, endDate ]);

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span>
              <i className="fa-solid fa-circle-dot"></i>
            </span>{" "}
            Band Details for:
          </h6>

          {/* Filters */}
          <div className="d-flex flex-wrap align-items-end gap-2">
            {/* Date Filters */}
            <div>
              <label>From: </label>
              <input
                className="form-control form-control-sm"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <label>To: </label>
              <input
                className="form-control form-control-sm"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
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
            <th>Class</th>
            <th>Band</th>
            <th>Class Teacher</th>
            <th>Total students</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {records.length > 0 ? (
            records.map((r, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{r.clas}</td>
                <td>{r.gradeData.gradename}</td>
                <td>{r.classteacher}</td>
                <td>{r.totalstudents}</td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                <td>
                  <Link to={`/clasdetails/${r.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No Class records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <ToastContainer />
    </div>
  );
}
