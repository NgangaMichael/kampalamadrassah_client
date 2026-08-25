import { useEffect, useState } from 'react';
import { timetableService, subjectService, teacherService, clasService, gradeService } from '../../services/api';
import TimetableModal from './TimetableModal';
import TimetableChart from '../../components/TimetableChart'; // Import the new component
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { usePermissions } from '../../hooks/usePermissions';

export default function Timetables() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const { isAdmin } = usePermissions();

  const [timetables, setTimetables] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [form, setForm] = useState({ subject: '', clas: '', grade: '', starttime: '', closetime: '', teacher: '', day: '', minutes: '', madrasahid: madrasahId });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [filterClass, setFilterClass] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterTeacher, setFilterTeacher] = useState('');
  const [filterDay, setFilterDay] = useState('');

  const totalSchedules = timetables.length;

  // Fetch resources
  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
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
        // Filter out parents
        const teachersOnly = tchs.filter(t => t.designation !== "Parent");
        setTeachers(teachersOnly);
        setClasses(cls);
        setGrades(grd);
      } catch (err) {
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
    const requiredFields = [
      { key: 'subject', label: 'Subject' },
      { key: 'clas', label: 'Class' },
      { key: 'grade', label: 'Grade' },
      { key: 'starttime', label: 'Start Time' },
      { key: 'closetime', label: 'Close Time' },
      { key: 'teacher', label: 'Teacher' },
      { key: 'day', label: 'Day' },
      // { key: 'minutes', label: 'Minutes' },
    ];

    const missingFields = requiredFields.filter(field => {
      const value = form[field.key];
      // handle numbers, strings, null safely
      if (typeof value === "string") return !value.trim();
      return value === "" || value === null || value === undefined;
    });

    if (missingFields.length > 0) {
      const missingNames = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);
    try {
      // Auto calculate minutes before saving
      const minutes = calculateMinutes(form.starttime, form.closetime);

      const payload = { 
        ...form,
        minutes,
      };

      if (editingId) {
        await timetableService.updateTimetable(editingId, payload);
      } else {
        await timetableService.createTimetable(payload);
      }

      // ✅ Re-fetch from server for consistent data
      const refreshed = await timetableService.getAllTimetables();
      setTimetables(refreshed);

      setForm({ subject: '', clas: '', grade: '', starttime: '', closetime: '', teacher: '', day: '', minutes: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      toast.error('Error Adding/Updating Schedule');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateMinutes = (start, end) => {
    if (!start || !end) return 0;

    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);

    const startDate = new Date(0, 0, 0, sh, sm);
    const endDate = new Date(0, 0, 0, eh, em);

    // Handle crossing midnight (optional but safer)
    if (endDate < startDate) {
      endDate.setDate(endDate.getDate() + 1);
    }

    return Math.floor((endDate - startDate) / 60000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this timetable entry?')) return;
    setLoading(true);
    try {
      await timetableService.deleteTimetable(id);
      setTimetables(prev => prev.filter(tt => tt.id !== id));
      toast.success('Schedule Deleted successfully!');
    } catch (err) {
      toast.error('Error Deleting Schedule');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = timetables.filter(tt =>
    (filterClass ? tt.clas === filterClass : true) &&
    (filterGrade ? tt.grade === filterGrade : true) &&
    (filterTeacher ? tt.teacher === filterTeacher : true) &&
    (filterDay ? tt.day === filterDay : true)
  );

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Timetables List</h6>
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
            Add Schedule
          </button>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by subject"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
            <select
              className="form-select form-select-sm w-auto"
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
            >
              <option value="">All Classes</option>
              {classes.map(c => (
                <option key={c.id} value={c.clas}>{c.clas}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
            >
              <option value="">All Grades</option>
              {grades.map(g => (
                <option key={g.id} value={g.gradename}>{g.gradename}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterTeacher}
              onChange={(e) => setFilterTeacher(e.target.value)}
            >
              <option value="">All Teachers</option>
              {teachers.map(t => (
                <option key={t.id} value={t.username}>{t.username}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterDay}
              onChange={(e) => setFilterDay(e.target.value)}
            >
              <option value="">All Days</option>
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>

          <div>
            <p className="my-1">Total number of Schedules: <span className="fw-bold">{totalSchedules}</span></p>
          </div>
        </div>
      </div>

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

      <hr />
      {loading && <div className="text-center">Loading...</div>}
      
      {/* Use the new TimetableChart component */}
      <TimetableChart 
        timetables={timetables}
        filterClass={filterClass}
        filterGrade={filterGrade}
        filterTeacher={filterTeacher}
        filterDay={filterDay}
      />

      <hr />

      {/* Scrollable Container for Table */}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>#</th><th>Subject</th><th>Class</th><th>Grade</th><th>Teacher</th><th>Day</th>
              <th>Start</th><th>Close</th><th>Minutes</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
            filtered.map((tt, i) => (
              <tr key={tt.id || i}>
                <td>{i + 1}</td>
                <td>{tt.subjectData?.subjectname}</td>
                <td>{tt.subjectData?.clasData?.clas}</td>
                <td>{tt.subjectData?.gradeData?.gradename}</td>
                <td>{tt.teacher}</td>
                <td>{tt.day}</td>
                <td>{tt.starttime}</td>
                <td>{tt.closetime}</td>
                <td>{tt.minutes || calculateMinutes(tt.starttime, tt.closetime)}</td>
                <td>
                  <Link to={`/subjectdetails/${tt.subject}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
                  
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
            ))):(
              <tr>
                <td colSpan="10" className="text-center">
                  No Schedules found.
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