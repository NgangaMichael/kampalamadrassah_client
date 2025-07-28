import { useState, useEffect } from "react";
import { scoreService, studentService, subjectService, gradeService, clasService } from "../../services/api";
import ScoreModal from "./ScoreModal";
import { useAuth } from '../../context/AuthContext';

export default function Score() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [scores, setScores] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [grades, setGrades] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({ student: "", subject: "", grade: "", clas: "", marks: "", madrasahid: madrasahId });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch data for dropdowns and scores
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [scoreData, studentData, subjectData, gradeData, classData] = await Promise.all([
          scoreService.getAllScores(),
          studentService.getAllStudents(),
          subjectService.getAllSubjects(),
          gradeService.getAllGrades(),
          clasService.getAllClases(),
        ]);
        setScores(scoreData);
        setStudents(studentData);
        setSubjects(subjectData);
        setGrades(gradeData);
        setClasses(classData);
      } catch (err) {
        setError("Failed to load data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (editingId) {
        const updatedScore = await scoreService.updateScore(editingId, form);
        setScores((prev) => prev.map((s) => (s.id === editingId ? updatedScore : s)));
      } else {
        const newScore = await scoreService.createScores(form);
        setScores((prev) => [...prev, newScore]);
      }
      setForm({ student: "", subject: "", grade: "", clas: "", marks: "", madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      setError(editingId ? "Failed to update score" : "Failed to add score");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this score?")) {
      setLoading(true);
      try {
        await scoreService.deleteScore(id);
        setScores((prev) => prev.filter((s) => s.id !== id));
      } catch (err) {
        setError("Failed to delete score");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredScores = scores.filter((s) => s.student.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

        <input
          type="text"
          className="form-control form-control-sm w-25 float-end mx-1"
          placeholder="Search by student..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button
          className="btn btn-sm btn-light float-end"
          data-bs-toggle="modal"
          data-bs-target="#scoreModal"
          onClick={() => {
            setForm({ student: "", subject: "", grade: "", clas: "", marks: "", madrasahid: madrasahId });
            setEditingId(null);
          }}
        >
          Add Score
        </button>

      <ScoreModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
        students={students}
        subjects={subjects}
        grades={grades}
        classes={classes}
      />

      <h6>Scores List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Grade</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredScores.map((s, i) => (
            <tr key={s.id}>
              <td>{i + 1}</td>
              <td>{s.student}</td>
              <td>{s.subject}</td>
              <td>{s.grade}</td>
              <td>{s.clas}</td>
              <td>{s.marks}</td>
              <td>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  data-bs-toggle="modal"
                  data-bs-target="#scoreModal"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setForm({ student: s.student, subject: s.subject, grade: s.grade, clas: s.clas, marks: s.marks });
                    setEditingId(s.id);
                  }}
                ></i>
                <i className="fa-solid fa-trash" style={{ cursor: "pointer" }} onClick={() => handleDelete(s.id)}></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
