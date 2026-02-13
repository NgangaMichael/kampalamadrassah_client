import { useEffect, useState } from 'react';
import { subjectService, teacherService, clasService, gradeService } from '../../services/api';
import SubjectModal from './SubjectModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { usePermissions } from '../../hooks/usePermissions';

export default function Subjects() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const { isAdmin } = usePermissions();

  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [form, setForm] = useState({ subjectname: '', teacher: '', clas: '', grade: '', madrasahid: madrasahId });
  const [editingId, setEditingId] = useState(null);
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
  const requiredFields = [
    { key: 'subjectname', label: 'Subject Name' },
    { key: 'teacher', label: 'Teacher' },
    { key: 'clas', label: 'Class' },
    { key: 'grade', label: 'Grade' },
  ];

  const missingFields = requiredFields.filter((field) => {
    const value = form[field.key];
      return String(value ?? '').trim() === '';
    });

    if (missingFields.length > 0) {
      const missingNames = missingFields.map((f) => f.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        await subjectService.updateSubject(editingId, form);
        toast.success("Subject Updated Successfully");
      } else {
        await subjectService.createSubjects(form);
        toast.success("Subject Added Successfully");
      }

      const refreshed = await subjectService.getAllSubjects();
      setSubjects(refreshed);

      setForm({ subjectname: '', teacher: '', clas: '', grade: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      console.error(err);
      toast.error("Error creating/updating subject");
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subject?')) return;
    setLoading(true);
    try {
      await subjectService.deleteSubject(id);
      setSubjects((prev) => prev.filter((s) => s.id !== id));
      toast.success("Subject Deleted Succesfully");
    } catch (err) {
      toast.success("Error Deleting Subject");
      console.error(err);
    } finally {
      setLoading(false);
    }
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
          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search subject"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
            <select className="form-select form-select-sm" value={filterTeacher} onChange={(e) => setFilterTeacher(e.target.value)}>
              <option value="">All Teachers</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.username}>{t.username}</option>
              ))}
            </select>

            <select className="form-select form-select-sm" value={filterClas} onChange={(e) => setFilterClas(e.target.value)}>
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c.id} value={c.clas}>{c.clas}</option>
              ))}
            </select>

            <select className="form-select form-select-sm" value={filterGrade} onChange={(e) => setFilterGrade(e.target.value)}>
              <option value="">All Grades</option>
              {grades.map((g) => (
                <option key={g.id} value={g.gradename}>{g.gradename}</option>
              ))}
            </select>
          </div>


          <div className=''>
            <p className="my-1">Total number of Subjects: <span className="fw-bold">{totalSubjects}</span></p>
          </div>
        </div>
      </div>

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
                {/* Use the same isAdmin check for Edit and Delete */}
                {isAdmin && (
                  <>
                    <i className="fa-solid fa-pen-to-square mx-1"></i>
                    <i className="fa-solid fa-trash"></i>
                  </>
                )}
                {/* <i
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
                ></i> */}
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
