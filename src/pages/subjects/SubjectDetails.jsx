import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { scoreService } from "../../services/api";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';

export default function SubjectDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [scores, setScores] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const totalBands = scores.length;

  // Fetch data for dropdowns and scores
  useEffect(() => {
    const fetchData = async () => {
      try {
        let data = await scoreService.getAllScores();
        let scoreData = data.filter((rec) => String(rec.subject) === String(id));
        console.log('ya data',data);
  
        setScores(scoreData);
      } catch (err) {
        console.error(err);
      } finally {
        console.log('error');
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const filteredScores = scores.filter((s) =>
    s.scoreData.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalMarks = filteredScores.reduce((sum, s) => sum + Number(s.marks || 0), 0);
  const meanGrade = filteredScores.length ? (totalMarks / filteredScores.length).toFixed(2) : 0;

  return (
    <div>     

        <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Results List For Subject: </h6>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />


          <div className=''>
            <p className="my-1">Total number of Students: <span className="fw-bold">{totalBands}</span></p>
            <p className="my-1">Mean Grade: <span className="fw-bold">{meanGrade}</span></p>
          </div>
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
              <td>{s.marks}%</td>
              <td>{s.remarks?.substring(0, 20)}{s.remarks?.length > 20 && '...'}</td>
              <td>{s.createdAt}</td>
            </tr>
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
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
