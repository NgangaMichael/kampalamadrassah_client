import { useState, useEffect } from "react";
import { scoreService, studentService, subjectService, gradeService, clasService } from "../../services/api";
import ScoreModal from "./ScoreModal";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from "react-router-dom";

export default function Score() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [scores, setScores] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [grades, setGrades] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({ student: "", subject: "", grade: "", clas: "", marks: "", term: "", remarks: "", madrasahid: madrasahId });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [filterSubject, setFilterSubject] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterClass, setFilterClass] = useState('');

  const totalBands = grades.length;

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
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getLatestScoresByStudent = (scores) => {
    const latestMap = new Map();

    scores.forEach((s) => {
      const existing = latestMap.get(s.student);

      // If not in map yet OR this one is newer, replace it
      if (!existing || new Date(s.createdAt) > new Date(existing.createdAt)) {
        latestMap.set(s.student, s);
      }
    });

    return Array.from(latestMap.values());
  };


  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    const requiredFields = [
      { key: 'student', label: 'Student' },
      { key: 'subject', label: 'Subject' },
      { key: 'grade', label: 'Grade' },
      { key: 'clas', label: 'Class' },
      { key: 'marks', label: 'Marks' },
      { key: 'term', label: 'Term' },
      { key: 'remarks', label: 'Remarks' }
    ];

    const missingFields = requiredFields.filter(field => !form[field.key]?.toString().trim());

    if (missingFields.length > 0) {
      const missingLabels = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingLabels}`);
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        const updatedScore = await scoreService.updateScore(editingId, form);
        setScores((prev) => prev.map((s) => (s.id === editingId ? updatedScore : s)));
        toast.success('Scores Updated successfully!');
      } else {
        const newScore = await scoreService.createScores(form);
        const updatedScores = await scoreService.getAllScores();
        setScores(updatedScores);
        // setScores((prev) => [...prev, newScore]);
        toast.success('Scores Added successfully!');
      }
      setForm({ student: "", subject: "", grade: "", clas: "", marks: "", term: "", remarks: "", madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      toast.error('Error Updating/Adding Scores');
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
        toast.success('Score Deleted successfully!');
      } catch (err) {
        toast.success('Error Deleting Score');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredScores = scores.filter((s) =>
  (filterSubject ? s.subjectData?.subjectname === filterSubject : true) &&
  (filterGrade ? s.gradeData?.gradename === filterGrade : true) &&
  (filterClass ? s.clasData?.clas === filterClass : true) &&
  (searchTerm
    ? s.scoreData?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    : true)
);


  // keep only the latest per student
  const uniqueLatestScores = getLatestScoresByStudent(filteredScores);

  const totalMarks = uniqueLatestScores.reduce(
    (sum, s) => sum + Number(s.marks || 0),
    0
  );

  const meanGrade = uniqueLatestScores.length
    ? (totalMarks / uniqueLatestScores.length).toFixed(2)
    : 0;

    const totalStudents = uniqueLatestScores.length;

  return (
    <div>     

        <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Results List</h6>
          <button
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#scoreModal"
            onClick={() => {
              setForm({ student: "", subject: "", grade: "", clas: "", marks: "", term: "", madrasahid: madrasahId });
              setEditingId(null);
            }}
          >
            Add Result
          </button>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
            <select
              className="form-select form-select-sm w-auto"
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.subjectname}>{s.subjectname}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
            >
              <option value="">All Bands</option>
              {grades.map((g) => (
                <option key={g.id} value={g.gradename}>{g.gradename}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c.id} value={c.clas}>{c.clas}</option>
              ))}
            </select>
          </div>


          <div className=''>
            {/* <p className="my-1">Total number of Students: <span className="fw-bold">{totalBands}</span></p> */}
            <p className="my-1">
              Total number of Students: <span className="fw-bold">{totalStudents}</span>
            </p>
            <p className="my-1">Mean Grade: <span className="fw-bold">{meanGrade}</span></p>
          </div>
        </div>
      </div>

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

      {loading && <div className="text-center">Loading...</div>}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Band</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Term</th>
            <th>Remarks</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {uniqueLatestScores.length > 0 ? (
            uniqueLatestScores.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.scoreData?.name}</td>
                <td>{s.subjectData?.subjectname}</td>
                <td>{s.gradeData?.gradename}</td>
                <td>{s.clasData?.clas}</td>
                <td>%{s.marks}</td>
                <td>{s.term}</td>
                <td>{s.remarks?.substring(0, 20)}{s.remarks?.length > 20 && '...'}</td>
                <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                <td>
                  <Link to={`/scoredetails/${s.student}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
                  <i
                    className="fa-solid fa-pen-to-square mx-1"
                    data-bs-toggle="modal"
                    data-bs-target="#scoreModal"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setForm({ student: s.student, subject: s.subject, grade: s.grade, clas: s.clas, marks: s.marks, term: s.term });
                      setEditingId(s.id);
                    }}
                  ></i>
                  <i
                    className="fa-solid fa-trash"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleDelete(s.id)}
                  ></i>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="text-center">
                No Results found.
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
