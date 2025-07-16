import { useState, useEffect } from 'react';
import { schoolfeeService } from '../../services/api';

export default function Schoolfees() {
  const [schoolfees, setSchoolfees] = useState([]);
  const [form, setForm] = useState({
    student: '',
    amount: '',
    term: '',
    year: '',
    parent: '',
    balance: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch schoolfees from API
  useEffect(() => {
    const fetchSchoolfees = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await schoolfeeService.getAllSchoolfees();
        setSchoolfees(data);
      } catch (err) {
        setError('Failed to fetch schoolfees');
        console.error('Error fetching schoolfees:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchoolfees();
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
      const newSchoolfee = await schoolfeeService.createSchoolfees(form);
      setSchoolfees((prev) => [...prev, newSchoolfee]);
      setForm({ student: '', amount: '', term: '', year: '', parent: '', balance: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add schoolfee');
      console.error('Error creating schoolfee:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (schoolfeeId) => {
    if (window.confirm('Are you sure you want to delete this schoolfee?')) {
      setLoading(true);
      setError(null);
      try {
        await schoolfeeService.deleteSchoolfee(schoolfeeId);
        setSchoolfees((prev) => prev.filter(schoolfee => schoolfee.id !== schoolfeeId));
      } catch (err) {
        setError('Failed to delete schoolfee');
        console.error('Error deleting schoolfee:', err);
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
        Add Schoolfee
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Schoolfee</h5>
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
                      <label htmlFor="amount" className="form-label">Amount</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="amount" 
                        value={form.amount} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                    <div className='col-md-6'>
                      <label htmlFor="term" className="form-label">Term</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="term" 
                        value={form.term} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="year" className="form-label">Year</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    id="year" 
                    value={form.year} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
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
                  <label htmlFor="balance" className="form-label">Balance</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    id="balance" 
                    value={form.balance} 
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

      <h6>Schoolfees List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Student</th>
            <th scope="col">Amount</th>
            <th scope="col">Term</th>
            <th scope="col">Year</th>
            <th scope="col">Parent</th>
            <th scope="col">Balance</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schoolfees.map((schoolfee, index) => (
            <tr key={schoolfee.id || index}>
              <td>{index + 1}</td>
              <td>{schoolfee.student}</td>
              <td>{schoolfee.amount}</td>
              <td>{schoolfee.term}</td>
              <td>{schoolfee.year}</td>
              <td>{schoolfee.parent}</td>
              <td>{schoolfee.balance}</td>
              <td>{schoolfee.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(schoolfee.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}