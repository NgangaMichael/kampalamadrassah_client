import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { attendanceService, scoreService, studentService, subjectService, gradeService, clasService } from "../../services/api";
import ScoreModal from "./ScoreModal";
import generateReportCard from "../../components/ReportCard";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';

export default function ScoreDetails() {
  const { user } = useAuth();
  const { id } = useParams();
  const madrasahId = user?.madrasahId;

  const [scores, setScores] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [grades, setGrades] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({ student: "", subject: "", grade: "", clas: "", marks: "", remarks: "", madrasahid: madrasahId });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [filterSubject, setFilterSubject] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const totalBands = grades.length;

  const ATTENDANCE_WEIGHTS = {
    'present': 1.0,
    'excused': 1.0,
    'late, present': 0.9, 
    'present, late': 0.9, 
    'late': 0.7,          
    'absent': 0.0
  };

  const TOTAL_SESSIONS_PER_TERM = 24; // 8 days * 3 months

  // Fetch data for dropdowns and scores
  useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const [scoreData, studentData, subjectData, gradeData, classData] =
        await Promise.all([
          scoreService.getAllScores(),
          studentService.getAllStudents(),
          subjectService.getAllSubjects(),
          gradeService.getAllGrades(),
          clasService.getAllClases(),
        ]);

      // ✅ ONLY filter by student from URL here
      const studentScores = scoreData.filter(
        (s) => String(s.student) === String(id)
      );

      setScores(studentScores);
      setStudents(studentData);
      setSubjects(subjectData);
      setGrades(gradeData);
      setClasses(classData);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [id]);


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
      await scoreService.updateScore(editingId, form);
      // ✅ RE-FETCH EVERYTHING to get populated data (names, class names, etc.)
      const allScores = await scoreService.getAllScores();
      const studentScores = allScores.filter(
        (s) => String(s.student) === String(id)
      );
      setScores(studentScores);
      
      toast.success('Scores Updated successfully!');
    } else {
      await scoreService.createScores(form);
      const allScores = await scoreService.getAllScores();
      const studentScores = allScores.filter(
        (s) => String(s.student) === String(id)
      );
      setScores(studentScores);
      toast.success('Scores Added successfully!');
    }
    
    // Reset form and close modal
    setForm({ student: "", subject: "", grade: "", clas: "", marks: "", remarks: "", madrasahid: madrasahId });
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

  const filteredScores = scores.filter((s) => {
  const subjectMatch = filterSubject
    ? s.subjectData?.subjectname === filterSubject
    : true;

  const gradeMatch = filterGrade
    ? s.gradeData?.gradename === filterGrade
    : true;

  const classMatch = filterClass
    ? s.clasData?.clas === filterClass
    : true;

  const scoreDate = new Date(s.createdAt);

  const fromMatch = fromDate
    ? scoreDate >= new Date(fromDate)
    : true;

  const toMatch = toDate
    ? scoreDate <= new Date(toDate + "T23:59:59")
    : true;

  return subjectMatch && gradeMatch && classMatch && fromMatch && toMatch;
});


  const totalMarks = filteredScores.reduce(
    (sum, s) => sum + Number(s.marks || 0),
    0
  );

  const meanGrade = filteredScores.length
    ? (totalMarks / filteredScores.length).toFixed(2)
    : 0;

    const calculateAttendancePercentage = (attendanceArray, targetTerm, targetClas, targetDate) => {
  if (!attendanceArray || attendanceArray.length === 0) return 0;

  const targetYear = new Date(targetDate).getFullYear();

  // Filter records to match the specific Term, Class, and Year
  const filtered = attendanceArray.filter(a => {
    const rYear = new Date(a.createdAt).getFullYear();
    return a.term === targetTerm && 
           String(a.clas) === String(targetClas) && 
           rYear === targetYear;
  });

  if (filtered.length === 0) return 0;

  const earnedPoints = filtered.reduce((sum, rec) => {
    const status = rec.attendance?.toLowerCase().trim();
    
    // Check if the specific status string exists in our weights
    if (ATTENDANCE_WEIGHTS[status] !== undefined) {
      return sum + ATTENDANCE_WEIGHTS[status];
    }
    
    // Fallback logic for variations
    if (status.includes('present') || status.includes('excused')) return sum + 1.0;
    if (status.includes('late')) return sum + 0.7;
    
    return sum;
  }, 0);

  const rawPercentage = (earnedPoints / TOTAL_SESSIONS_PER_TERM) * 100;
  return Math.min(Math.round(rawPercentage), 100); 
};

  return (
    <div>     

        <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Results List</h6>
          
          {/* <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          /> */}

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

            <input
              type="date"
              className="form-control form-control-sm w-auto"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />

            <input
              type="date"
              className="form-control form-control-sm w-auto"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />

          </div>
          <div className=''>
            {/* <p className="my-1">Total number of Students: <span className="fw-bold">{totalBands}</span></p> */}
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
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Band</th>
            <th>Class</th>
            <th>Marks</th>
            <th>Attendance</th>
            <th>Term</th>
            <th>Remarks</th>
            <th>Date</th>
            <th>Actions</th>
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
              <td>%{s.marks}</td>
              <td className="fw-bold">
                {calculateAttendancePercentage(
                  s.scoreData?.atendance, 
                  s.term, 
                  s.clas, 
                  s.createdAt
                )}%
              </td>
              <td>{s.term}</td>
              <td>{s.remarks?.substring(0, 20)}{s.remarks?.length > 20 && '...'}</td>
              <td>{s.createdAt}</td>
              <td>
                <i
                  className="fa-solid fa-print mx-2"
                  style={{ cursor: "pointer" }}
                  onClick={async () => {
  try {
    const targetTerm = s.term;
    const targetClas = s.clas;
    const targetYear = new Date(s.createdAt).getFullYear();

    // 1. Filter the ACTUAL attendance records for this student/term/year
    const studentAttendanceRecords = s.scoreData?.atendance?.filter(a => {
      const aYear = new Date(a.createdAt).getFullYear();
      return a.term === targetTerm && 
             String(a.clas) === String(targetClas) && 
             aYear === targetYear;
    }) || [];

    // 2. Filter scores for the report card
    const reportScores = scores.filter(score => {
      const sYear = new Date(score.createdAt).getFullYear();
      return score.term === targetTerm && 
             score.clas === targetClas && 
             sYear === targetYear;
    });

    // 3. PASS THE ARRAY (studentAttendanceRecords) instead of the percentage number
    generateReportCard(s, reportScores, targetTerm, s.clasData?.clas, studentAttendanceRecords, targetYear);

  } catch (err) {
    console.error("Error generating report card:", err);
  }
}}
                ></i>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  data-bs-toggle="modal"
                  data-bs-target="#scoreModal"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setForm({ 
                      student: s.student, 
                      subject: s.subject, 
                      grade: s.grade, 
                      clas: s.clas,
                      marks: s.marks,
                      remarks: s.remarks || "",
                      term: s.term || ""
                    });
                    setEditingId(s.id);
                  }}
                ></i>
                <i className="fa-solid fa-trash" style={{ cursor: "pointer" }} onClick={() => handleDelete(s.id)}></i>
              </td>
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