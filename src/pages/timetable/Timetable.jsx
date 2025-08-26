import { useEffect, useState } from 'react';
import { timetableService, subjectService, teacherService, clasService, gradeService } from '../../services/api';
import TimetableModal from './TimetableModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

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
        // setTeachers(tchs);
         // ✅ Filter out parents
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
      { key: 'minutes', label: 'Minutes' },
    ];

    const missingFields = requiredFields.filter(field => !form[field.key]?.trim());

    if (missingFields.length > 0) {
      const missingNames = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        const updated = await timetableService.updateTimetable(editingId, form);
        setTimetables(prev => prev.map(tt => tt.id === editingId ? updated : tt));
        toast.success('Schedule Updated successfully!');
      } else {
        const created = await timetableService.createTimetable(form);
        setTimetables(prev => [...prev, created]);
        toast.success('Schedule Added successfully!');
      }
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

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this timetable entry?')) return;
    setLoading(true);
    try {
      await timetableService.deleteTimetable(id);
      setTimetables(prev => prev.filter(tt => tt.id !== id));
      toast.success('Schedule Deleted successfully!');
    } catch (err) {
      toast.success('Error Deleting Schedule');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = timetables.filter(tt =>
    // tt.subject.toLowerCase().includes(search.toLowerCase()) &&
    (filterClass ? tt.clas === filterClass : true) &&
    (filterGrade ? tt.grade === filterGrade : true) &&
    (filterTeacher ? tt.teacher === filterTeacher : true) &&
    (filterDay ? tt.day === filterDay : true)
  );

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // Extract unique time slots from timetables
  const timeSlots = Array.from(
    new Set(
      timetables.map(tt => `${tt.starttime} - ${tt.closetime}`)
    )
  ).sort(); // sort to ensure order

  // Create a lookup: timeSlot -> day -> subject info
  const timetableMap = {};
    timeSlots.forEach(slot => {
      timetableMap[slot] = {};
      daysOfWeek.forEach(day => {
        timetableMap[slot][day] = timetables.find(
          t => `${t.starttime} - ${t.closetime}` === slot && t.day === day
        ) || null;
      });
    });

    // Predefined fixed colors per subject
  const fixedSubjectColors = {
    Math: "bg-primary text-white",
    english: "bg-success text-white",
    Science: "bg-warning text-dark",
    history: "bg-danger text-white",
    Geography: "bg-info text-dark",
    Arabic: "bg-secondary text-white",
    Quran: "bg-light text-dark",
    // Add more subjects here as needed
  };

  function getSubjectColor(subject) {
    // Default color if subject not in mapping
    return fixedSubjectColors[subject] || "bg-light text-dark";
  }

  return (
    <div>
      
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Timetables List</h6>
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

          <div className=''>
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
      <table className="table table-bordered text-center align-middle">
        <thead className="table-primary">
          <tr>
            <th>Time</th>
            {daysOfWeek.map(day => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(slot => (
            <tr key={slot}>
              <td className="fw-bold table-secondary">{slot}</td>
              {daysOfWeek.map(day => {
                const entry = timetableMap[slot][day];
                return (
                  <td 
                    key={day} 
                    className={entry ? getSubjectColor(entry.subject) : "bg-light"}
                  >
                    {entry ? (
                      <>
                        <div className="fw-bold">{entry.subject}</div>
                        <div className="small">{entry.teacher}</div>
                        <div className="small">{entry.clas}</div>
                      </>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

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
              <td>{tt.subjectData.subjectname}</td>
              <td>{tt.subjectData.clasData.clas}</td>
              <td>{tt.subjectData.gradeData.gradename}</td>
              <td>{tt.teacher}</td>
              <td>{tt.day}</td>
              <td>{tt.starttime}</td>
              <td>{tt.closetime}</td>
              <td>{tt.minutes}</td>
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
