import { useState, useEffect } from 'react';
import { clasService } from '../../services/api';

export default function Clas() {
  const [clases, setClases] = useState([]);
  const [form, setForm] = useState({
    clas: '',
    grade: '',
    classteacher: '',
    totalstudents: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch clases from API
  useEffect(() => {
    const fetchClases = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await clasService.getAllClases();
        setClases(data);
      } catch (err) {
        setError('Failed to fetch clases');
        console.error('Error fetching clases:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchClases();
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
      const newClase = await clasService.createClases(form);
      setClases((prev) => [...prev, newClase]);
      setForm({ clas: '', grade: '', classteacher: '', totalstudents: '' }); // Reset form
    } catch (err) {
      setError('Failed to add clas');
      console.error('Error creating clas:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (clasId) => {
    if (window.confirm('Are you sure you want to delete this clas?')) {
      setLoading(true);
      setError(null);
      try {
        await clasService.deleteClas(clasId);
        setClases((prev) => prev.filter(clas => clas.id !== clasId));
      } catch (err) {
        setError('Failed to delete clas');
        console.error('Error deleting clas:', err);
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
        Add Class
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Class</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="class" className="form-label">Class</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="clas" 
                    value={form.clas} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <div className='row'>
                    <div className='col-md-6'>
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
                    <div className='col-md-6'>
                      <label htmlFor="classteacher" className="form-label">Class Teacher</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="classteacher" 
                        value={form.classteacher} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="totalstudents" className="form-label">Total Students</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="totalstudents" 
                    value={form.totalstudents} 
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

      <h6>Parents List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Class</th>
            <th scope="col">Grade</th>
            <th scope="col">Class Teacher</th>
            <th scope="col">Total Students</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clases.map((clase, index) => (
            <tr key={clase.id || index}>
              <td>{index + 1}</td>
              <td>{clase.clas}</td>
              <td>{clase.grade}</td>
              <td>{clase.classteacher}</td>
              <td>{clase.totalstudents}</td>
              <td>{clase.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(clase.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}