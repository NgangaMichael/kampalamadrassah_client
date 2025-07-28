import { useEffect, useState } from 'react';
import { subjectService, teacherService, clasService, gradeService } from '../../services/api';
import SubjectModal from './SubjectModal';
import { useAuth } from '../../context/AuthContext';

export default function Subjects() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [form, setForm] = useState({ subjectname: '', teacher: '', clas: '', grade: '', madrasahid: madrasahId });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch subjects, teachers, classes, grades
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [subjectData, teacherData, classData, gradeData] = await Promise.all([
          subjectService.getAllSubjects(),
          teacherService.getAllTeachers(),
          clasService.getAllClases(),
          gradeService.getAllGrades()
        ]);
        setSubjects(subjectData);
        setTeachers(teacherData);
        setClasses(classData);
        setGrades(gradeData);
      } catch (err) {
        setError('Failed to fetch data');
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
    setError(null);
    try {
      if (editingId) {
        const updated = await subjectService.updateSubject(editingId, form);
        setSubjects((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
      } else {
        const created = await subjectService.createSubjects(form);
        setSubjects((prev) => [...prev, created]);
      }

      setForm({ subjectname: '', teacher: '', clas: '', grade: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to save subject');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subject?')) return;
    setLoading(true);
    setError(null);
    try {
      await subjectService.deleteSubject(id);
      setSubjects((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError('Failed to delete subject');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSubjects = subjects.filter((s) =>
    s.subjectname?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      <input
        type="text"
        className="form-control form-control-sm w-25 float-end mx-1"
        placeholder="Search subject"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="btn btn-sm btn-light float-end"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        onClick={() => {
          setForm({ subjectname: '', teacher: '', clas: '', grade: '', madrasahid: madrasahId });
          setEditingId(null);
        }}
        disabled={loading}
      >
        Add Subject
      </button>

      <SubjectModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingId}
        teachers={teachers}
        classes={classes}
        grades={grades}
      />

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
          {filteredSubjects.map((subject, index) => (
            <tr key={subject.id || index}>
              <td>{index + 1}</td>
              <td>{subject.subjectname}</td>
              <td>{subject.teacher}</td>
              <td>{subject.clas}</td>
              <td>{subject.grade}</td>
              <td>{subject.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      subjectname: subject.subjectname,
                      teacher: subject.teacher,
                      clas: subject.clas,
                      grade: subject.grade
                    });
                    setEditingId(subject.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleDelete(subject.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
