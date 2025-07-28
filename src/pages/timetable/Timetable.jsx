import { useEffect, useState } from 'react';
import { timetableService, subjectService, teacherService, clasService, gradeService } from '../../services/api';
import TimetableModal from './TimetableModal';
import { useAuth } from '../../context/AuthContext';

export default function Timetables() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [timetables, setTimetables] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [form, setForm] = useState({ subject: '', clas: '', grade: '', starttime: '', closetime: '', teacher: '', day: '', minutes: '', madrasahid: madrasahId });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch resources
  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const [tt, subs, tchs, cls, grd] = await Promise.all([
          timetableService.getAllTimetables(),
          subjectService.getAllSubjects(),
          teacherService.getAllTeachers(),
          clasService.getAllClases(),
          gradeService.getAllGrades()
        ]);
        setTimetables(tt);
        setSubjects(subs);
        setTeachers(tchs);
        setClasses(cls);
        setGrades(grd);
      } catch (err) {
        setError('Failed load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        const updated = await timetableService.updateTimetable(editingId, form);
        setTimetables(prev => prev.map(tt => tt.id === editingId ? updated : tt));
      } else {
        const created = await timetableService.createTimetable(form);
        setTimetables(prev => [...prev, created]);
      }
      setForm({ subject: '', clas: '', grade: '', starttime: '', closetime: '', teacher: '', day: '', minutes: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed saving timetable');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this timetable entry?')) return;
    setLoading(true);
    setError(null);
    try {
      await timetableService.deleteTimetable(id);
      setTimetables(prev => prev.filter(tt => tt.id !== id));
    } catch (err) {
      setError('Failed to delete entry');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = timetables.filter(tt =>
    tt.subject.toLowerCase().includes(search.toLowerCase())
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
        placeholder="Search by subject"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button
        className="btn btn-sm btn-light float-end"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        disabled={loading}
        onClick={() => {
          setForm({ subject: '', clas: '', grade: '', starttime: '', closetime: '', teacher: '', day: '', minutes: '', madrasahid: madrasahId });
          setEditingId(null);
        }}
      >
        Add Timetable
      </button>

      <TimetableModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingId}
        subjects={subjects}
        teachers={teachers}
        classes={classes}
        grades={grades}
      />

      <h6>Timetables List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th><th>Subject</th><th>Class</th><th>Grade</th><th>Teacher</th><th>Day</th>
            <th>Start</th><th>Close</th><th>Minutes</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((tt, i) => (
            <tr key={tt.id || i}>
              <td>{i + 1}</td>
              <td>{tt.subject}</td>
              <td>{tt.clas}</td>
              <td>{tt.grade}</td>
              <td>{tt.teacher}</td>
              <td>{tt.day}</td>
              <td>{tt.starttime}</td>
              <td>{tt.closetime}</td>
              <td>{tt.minutes}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor:'pointer'}}></i>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{cursor:'pointer'}}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({ subject: tt.subject, clas: tt.clas, grade: tt.grade, starttime: tt.starttime, closetime: tt.closetime, teacher: tt.teacher, day: tt.day, minutes: tt.minutes });
                    setEditingId(tt.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash"
                  style={{cursor:'pointer'}}
                  onClick={() => handleDelete(tt.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
