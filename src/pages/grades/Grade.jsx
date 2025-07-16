import { useState, useEffect } from 'react';
import { gradeService } from '../../services/api';

export default function Grade() {
  const [grades, setGrades] = useState([]);
  const [form, setForm] = useState({
    gradename: '',
    fees: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch grades from API
  useEffect(() => {
    const fetchGrades = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await gradeService.getAllGrades();
        setGrades(data);
      } catch (err) {
        setError('Failed to fetch grades');
        console.error('Error fetching grades:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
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
      const newGrade = await gradeService.createGrades(form);
      setGrades((prev) => [...prev, newGrade]);
      setForm({ gradename: '', fees: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add grade');
      console.error('Error creating grade:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (gradeId) => {
    if (window.confirm('Are you sure you want to delete this grade?')) {
      setLoading(true);
      setError(null);
      try {
        await gradeService.deleteGrade(gradeId);
        setGrades((prev) => prev.filter(grade => grade.id !== gradeId));
      } catch (err) {
        setError('Failed to delete grade');
        console.error('Error deleting grade:', err);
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
        Add Grade
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Grade</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="name" className="form-label">Grade Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="gradename" 
                    value={form.gradename} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                
                <div className="mb-2">
                  <label htmlFor="fees" className="form-label">Fees</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    id="fees" 
                    value={form.fees} 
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

      <h6>Grades List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Grade</th>
            <th scope="col">Fees</th>
            <th scope="col">Created</th>
          </tr>
        </thead>
        <tbody>
          {grades.map((grade, index) => (
            <tr key={grade.id || index}>
              <td>{index + 1}</td>
              <td>{grade.gradename}</td>
              <td>{grade.fees}</td>
              <td>{grade.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(grade.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}