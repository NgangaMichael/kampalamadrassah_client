import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { studentService } from "../../services/api";
import { ToastContainer } from "react-toastify";

export default function ClasDetails() {
  const { id } = useParams();
  const [records, setRecords] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        let data = await studentService.getAllStudents();
        let filtered = data.filter((rec) => String(rec.clas) === String(id));

        // ✅ Apply date filter
        if (startDate && endDate) {
          filtered = filtered.filter((r) => {
            const day = new Date(r.createdAt); // using createdAt
            return day >= new Date(startDate) && day <= new Date(endDate);
          });
        }

        // ✅ Apply search filter (case-insensitive)
        if (search) {
          filtered = filtered.filter((r) =>
            r.name.toLowerCase().includes(search.toLowerCase())
          );
        }

        // ✅ Apply gender filter
        if (genderFilter !== "All") {
          filtered = filtered.filter(
            (r) => r.gender.toLowerCase() === genderFilter.toLowerCase()
          );
        }

        setRecords(filtered);
      } catch (err) {
        console.log(err);
      }
    };

    fetchStudents();
  }, [id, startDate, endDate, search, genderFilter]);

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span>
              <i className="fa-solid fa-circle-dot"></i>
            </span>{" "}
            Class Details for:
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

            {/* Search by Name */}
            <div>
              <label>Search Student: </label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Enter name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Gender Filter */}
            <div>
              <label>Gender: </label>
              <select
                className="form-control form-control-sm"
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <hr />
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Gender</th>
            <th>Class</th>
            <th>Grade</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {records.length > 0 ? (
            records.map((r, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{r.name}</td>
                <td>{r.gender}</td>
                <td>{r.clasData?.clas}</td>
                <td>{r.gradeData?.gradename}</td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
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
      </div>
      <ToastContainer />
    </div>
  );
}
