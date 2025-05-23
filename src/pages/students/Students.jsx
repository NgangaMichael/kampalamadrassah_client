import { useState, useEffect } from 'react';
import { studentService } from '../../services/api';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    grade: '',
    parent: '',
    year: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch students from API
  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await studentService.getAllStudents();
        setStudents(data);
      } catch (err) {
        setError('Failed to fetch students');
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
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
      const newStudent = await studentService.createStudent(form);
      setStudents((prev) => [...prev, newStudent]);
      setForm({ name: '', age: '', gender: '', grade: '', parent: '', year: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add student');
      console.error('Error creating student:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setLoading(true);
      setError(null);
      try {
        await studentService.deleteStudent(studentId);
        setStudents((prev) => prev.filter(student => student.id !== studentId));
      } catch (err) {
        setError('Failed to delete student');
        console.error('Error deleting student:', err);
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
        Add Student
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Student</h5>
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
                    <div className='col-md-4'>
                      <label htmlFor="age" className="form-label">Age</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="age" 
                        value={form.age} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="gender" className="form-label">Gender</label>
                      <select
                        className="form-control"
                        id="gender"
                        value={form.gender}
                        onChange={handleChange}
                        disabled={loading}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div className='col-md-4'>
                      <label htmlFor="grade" className="form-label">Grade</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="grade" 
                        value={form.grade} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="parent" className="form-label">Parent</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="parent" 
                    value={form.parent} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="year" className="form-label">Year</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="year" 
                    value={form.year} 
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

      <h6>Students List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">Gender</th>
            <th scope="col">Parent</th>
            <th scope="col">Grade</th>
            <th scope="col">Class</th>
            <th scope="col">Date</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id || index}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.gender}</td>
              <td>{student.parent}</td>
              <td>{student.grade}</td>
              <td>{student.year}</td>
              <td>{student.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(student.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}