import { useState, useEffect } from 'react';
import { scoreService } from '../../services/api';

export default function Score() {
  const [scores, setScores] = useState([]);
  const [form, setForm] = useState({
    student: '',
    subject: '',
    grade: '',
    clas: '',
    marks: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch scores from API
  useEffect(() => {
    const fetchScores = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await scoreService.getAllScores();
        setScores(data);
      } catch (err) {
        setError('Failed to fetch scores');
        console.error('Error fetching scores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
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
      const newScore = await scoreService.createScores(form);
      setScores((prev) => [...prev, newScore]);
      setForm({ student: '', subject: '', grade: '', clas: '', marks: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add score');
      console.error('Error creating score:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (scoreId) => {
    if (window.confirm('Are you sure you want to delete this score?')) {
      setLoading(true);
      setError(null);
      try {
        await scoreService.deleteScore(scoreId);
        setScores((prev) => prev.filter(score => score.id !== scoreId));
      } catch (err) {
        setError('Failed to delete score');
        console.error('Error deleting score:', err);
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
        Add Score
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Score</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="student" className="form-label">Student</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="student" 
                    value={form.student} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <div className='row'>
                    <div className='col-md-6'>
                      <label htmlFor="subbject" className="form-label">Subject</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="subject" 
                        value={form.subject} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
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
                  </div>
                </div>
                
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
                  <label htmlFor="marks" className="form-label">Marks</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="marks" 
                    value={form.marks} 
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

      <h6>Scores List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Student</th>
            <th scope="col">Subject</th>
            <th scope="col">Grade</th>
            <th scope="col">Class</th>
            <th scope="col">Marks</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, index) => (
            <tr key={score.id || index}>
              <td>{index + 1}</td>
              <td>{score.student}</td>
              <td>{score.subject}</td>
              <td>{score.grade}</td>
              <td>{score.clas}</td>
              <td>{score.marks}</td>
              <td>{score.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(score.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}