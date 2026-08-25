import { useState, useEffect } from 'react';
import { teacherService, subjectService } from '../../services/api';
import TeacherModal from './TeacherModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function Teachers() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [teachers, setTeachers] = useState([]);
  const [subbject, setSubjects] = useState([]);
  const [form, setForm] = useState({ username: '', subject: '', phone: '', email: '', password: '', designation: '', madrasahid: madrasahId });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [designationFilter, setDesignationFilter] = useState('');

  const totalTeachers = teachers.length;

  // Fetch all teachers
  useEffect(() => {
    const fetchTeachers = async () => {
      setLoading(true);
      try {
        const data = await teacherService.getAllTeachers();
        console.log(data)
        const teachersOnly = data.filter(user => user.designation !== "Parent");

        const subjectdata = await subjectService.getAllSubjects();
        
        setTeachers(teachersOnly);
        setSubjects(subjectdata);

      } catch (err) {
        console.error('this is the error here',err);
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
    const requiredFields = [
      { key: 'username', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'designation', label: 'Designation' },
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
        await teacherService.updateTeacher(editingId, form);
        toast.success("Teacher Updated Successfully");
      } else {
        await teacherService.createTeachers(form);
        toast.success("Teacher Created Successfully");
      }

      setForm({ username: '', phone: '', email: '', subject: '', password: '', designation: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();

      // Reload the page after a brief delay so the user sees the toast
      setTimeout(() => {
        window.location.reload();
      }, 500);

    } catch (err) {
      toast.error("Error saving teacher");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this teacher?')) return;

    setLoading(true);
    try {
      await teacherService.deleteTeacher(id);
      setTeachers((prev) => prev.filter((t) => t.id !== id));
      toast.success("Teacher Deleted Succesfully");
    } catch (err) {
      toast.error("Error Deleting Teacher");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTeachers = teachers.filter((t) =>
    t.username?.toLowerCase().includes(search.toLowerCase()) &&
    (designationFilter === '' || t.designation === designationFilter)
  );

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Teachers List</h6>
          <button
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            disabled={loading}
            onClick={() => {
              setForm({ username: '', phone: '', email: '', subject: '', password: '', designation: '', madrasahid: madrasahId });
              setEditingId(null);
            }}
          >
            Add Teacher
          </button>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select form-select-sm w-25 float-end mx-1"
            value={designationFilter}
            onChange={(e) => setDesignationFilter(e.target.value)}
          >
            <option value="">All Designations</option>
            {Array.from(new Set(teachers.map((t) => t.designation))).map((designation, index) => (
              <option key={index} value={designation}>
                {designation}
              </option>
            ))}
          </select>

          <div>
            <p className="my-1">Total number of Teachers: <span className="fw-bold">{totalTeachers}</span></p>
          </div>
        </div>
      </div>

      <TeacherModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingId}
        subbject={subbject}
      />

      {loading && <div className="text-center">Loading...</div>}

      {/* Scrollable Container for Table */}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Subject</th>
              <th>Designation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.length > 0 ? (
            filteredTeachers.map((teacher, index) => (
              <tr key={teacher.id || index}>
                <td>{index + 1}</td>
                <td>{teacher.username}</td>
                <td>{teacher.email}</td>
                <td>{teacher.phone}</td>
                <td>{teacher.subjectData?.subjectname || "No Subject"}</td>
                <td>{teacher.designation}</td>
                <td>
                  <Link to={`/teacherdetails/${teacher.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
                  <i
                    className="fa-solid fa-pen-to-square mx-1"
                    style={{ cursor: 'pointer' }}
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    onClick={() => {
                      setForm({
                        username: teacher.username,
                        email: teacher.email,
                        phone: teacher.phone,
                        subject: teacher.subjectname,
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
            ))):(
              <tr>
                <td colSpan="9" className="text-center">
                  No Teachers found.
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