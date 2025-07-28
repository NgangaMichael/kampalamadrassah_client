import { useState, useEffect } from 'react';
import { teacherService } from '../../services/api';
import TeacherModal from './TeacherModal';
import { useAuth } from '../../context/AuthContext';

export default function Teachers() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ username: '', email: '', password: '', designation: '', madrasahid: madrasahId });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');

  // Fetch all teachers
  useEffect(() => {
    const fetchTeachers = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await teacherService.getAllTeachers();
        setTeachers(data);
      } catch (err) {
        setError('Failed to fetch teachers');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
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
        const updated = await teacherService.updateTeacher(editingId, form);
        setTeachers((prev) => prev.map((t) => (t.id === editingId ? updated : t)));
      } else {
        const created = await teacherService.createTeachers(form);
        setTeachers((prev) => [...prev, created]);
      }

      setForm({ username: '', email: '', password: '', designation: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError(editingId ? 'Failed to update teacher' : 'Failed to add teacher');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this teacher?')) return;

    setLoading(true);
    setError(null);
    try {
      await teacherService.deleteTeacher(id);
      setTeachers((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete teacher');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTeachers = teachers.filter((t) =>
    t.username?.toLowerCase().includes(search.toLowerCase())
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
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn btn-sm btn-light float-end"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
          disabled={loading}
          onClick={() => {
            setForm({ username: '', email: '', password: '', designation: '', madrasahid: madrasahId });
            setEditingId(null);
          }}
        >
          Add Teacher
        </button>

      <TeacherModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingId}
      />

      <h6>Teachers List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeachers.map((teacher, index) => (
            <tr key={teacher.id || index}>
              <td>{index + 1}</td>
              <td>{teacher.username}</td>
              <td>{teacher.email}</td>
              <td>{teacher.designation}</td>
              <td>
                <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      username: teacher.username,
                      email: teacher.email,
                      password: '', // Keep empty for update
                      designation: teacher.designation
                    });
                    setEditingId(teacher.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleDelete(teacher.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
