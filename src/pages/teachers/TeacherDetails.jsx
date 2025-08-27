import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { subjectService, teacherService, clasService, gradeService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function TeacherDetails() {
  const { user } = useAuth();
  const { id } = useParams();
  const madrasahId = user?.madrasahId;

  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [filterTeacher, setFilterTeacher] = useState('');
  const [filterClas, setFilterClas] = useState('');
  const [filterGrade, setFilterGrade] = useState('');

  const totalSubjects = subjects.length;

  // Fetch subjects, teachers, classes, grades
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let data = await subjectService.getAllSubjects();
        let filtered = data.filter((rec) => String(rec.teacher) === String(id));

        setSubjects(filtered);
      } catch (err) {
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

  const filteredSubjects = subjects.filter((s) => {
    const matchSearch = s.subjectname?.toLowerCase().includes(search.toLowerCase());
    const matchTeacher = filterTeacher ? s.teacher === filterTeacher : true;
    const matchClas = filterClas ? s.clas === filterClas : true;
    const matchGrade = filterGrade ? s.grade === filterGrade : true;

    return matchSearch && matchTeacher && matchClas && matchGrade;
  });


  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Subjects List</h6>
          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search subject"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
          </div>


          <div className=''>
            <p className="my-1">Total number of Subjects: <span className="fw-bold">{totalSubjects}</span></p>
          </div>
        </div>
      </div>


      <h6>Subjects List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject</th>
            <th>Teacher</th>
            <th>Class</th>
            <th>Grade</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredSubjects.length > 0 ? (
          filteredSubjects.map((subject, index) => (
            <tr key={subject.id || index}>
              <td>{index + 1}</td>
              <td>{subject.subjectname}</td>
              <td>{subject.teacherData.username}</td>
              <td>{subject.clasData.clas}</td>
              <td>{subject.gradeData.gradename}</td>
              <td>{subject.createdAt?.substring(0, 10)}</td>
              <td>
                <Link to={`/subjectdetails/${subject.id}`}>
                  <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                </Link>                
              </td>
            </tr>
          ))): (
            <tr>
              <td colSpan="9" className="text-center">
                No Subjects found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    <ToastContainer />
    </div>
  );
}

