import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { scoreService, timetableService } from "../../services/api";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import TimetableChart from '../../components/TimetableChart'; // Import the TimetableChart component

export default function StudentDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [scores, setScores] = useState([]);
  const [timetables, setTimetables] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const totalBands = scores.length;

  // Fetch data for scores and timetables
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch scores
        let data = await scoreService.getAllScores();
        let scoreData = data.filter((rec) => String(rec.student) === String(id));
        console.log('ya data', scoreData, id);
        setScores(scoreData);

        // Fetch timetables
        const timetableData = await timetableService.getAllTimetables();
        setTimetables(timetableData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const filteredScores = scores.filter((s) =>
    s.scoreData.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalMarks = filteredScores.reduce((sum, s) => sum + Number(s.marks || 0), 0);
  const meanGrade = filteredScores.length ? (totalMarks / filteredScores.length).toFixed(2) : 0;

  return (
    <div>     
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Results For Student: </h6>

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

          <div className=''>
            <p className="my-1">Total number of Subjects: <span className="fw-bold">{totalBands}</span></p>
            <p className="my-1">Mean Grade: <span className="fw-bold">{meanGrade}</span></p>
          </div>
        </div>
      </div>

      {/* Add Timetable Section */}
      <div className="card card1 mt-3">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-calendar-days"></i></span> Student Timetable</h6>
        </div>
      </div>

      {loading && <div className="text-center">Loading timetable...</div>}
      
      {/* Display the timetable chart */}
      <TimetableChart 
        timetables={timetables}
        // You can add filters here if needed, for example:
        // filterClass={studentClass}
        // filterGrade={studentGrade}
      />

      <hr />

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-chart-line"></i></span> Academic Results</h6>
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
              <td>{s.scoreData.name}</td>
              <td>{s.subjectData.subjectname}</td>
              <td>{s.gradeData.gradename}</td>
              <td>{s.clasData.clas}</td>
              <td>{s.marks}</td>
              <td>{s.remarks?.substring(0, 20)}{s.remarks?.length > 20 && '...'}</td>
              <td>{s.createdAt}</td>
            </tr>
          ))):(
            <tr>
              <td colSpan="8" className="text-center">
                No Results found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}