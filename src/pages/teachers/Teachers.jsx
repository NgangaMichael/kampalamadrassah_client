import { useState, useEffect } from 'react';
import { teacherService } from '../../services/api';

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    designation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch teachers from API
  useEffect(() => {
    const fetchParents = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await teacherService.getAllTeachers();
        setTeachers(data);
      } catch (err) {
        setError('Failed to fetch teachers');
        console.error('Error fetching teachers:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchParents();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const newParent = await teacherService.createTeachers(form);
      setTeachers((prev) => [...prev, newParent]);
      setForm({ name: '', email: '', password: '', designation: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add teacher');
      console.error('Error creating teacher:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (parentId) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      setLoading(true);
      setError(null);
      try {
        await teacherService.deleteTeacher(parentId);
        setTeachers((prev) => prev.filter(teacher => teacher.id !== parentId));
      } catch (err) {
        setError('Failed to delete teacher');
        console.error('Error deleting teacher:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      <button 
        type="button" 
        className="btn btn-light btn-sm float-end" 
        data-bs-toggle="modal" 
        data-bs-target="#exampleModal"
        disabled={loading}
      >
        Add Teacher
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Teacher</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="name" 
                    value={form.name} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <div className='row'>
                    <div className='col-md-6'>
                      <label htmlFor="age" className="form-label">Email</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        id="email" 
                        value={form.email} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                    <div className='col-md-6'>
                      <label htmlFor="grade" className="form-label">Password</label>
                      <input 
                        type="password" 
                        className="form-control" 
                        id="password" 
                        value={form.password} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="teacher" className="form-label">Designation</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="designation" 
                    value={form.designation} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-sm btn-secondary" 
                data-bs-dismiss="modal"
                id="closeModalBtn"
                disabled={loading}
              >
                Close
              </button>
              <button 
                type="button" 
                className="btn btn-sm btn-primary" 
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <h6>Users List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Designation</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((teacher, index) => (
            <tr key={teacher.id || index}>
              <td>{index + 1}</td>
              <td>{teacher.username}</td>
              <td>{teacher.email}</td>
              <td>{teacher.designation}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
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