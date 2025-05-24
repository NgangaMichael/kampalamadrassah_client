import { useState, useEffect } from 'react';
import { parentService } from '../../services/api';

export default function Parents() {
  const [parents, setParents] = useState([]);
  const [form, setForm] = useState({
    username: '',
    email: '',
    phone: '',
    address: '',
    relationshiptostudent: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch parents from API
  useEffect(() => {
    const fetchParents = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await parentService.getAllParents();
        setParents(data);
      } catch (err) {
        setError('Failed to fetch parents');
        console.error('Error fetching parents:', err);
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
      const newParent = await parentService.createParents(form);
      setParents((prev) => [...prev, newParent]);
      setForm({ username: '', email: '', phone: '', address: '', relationshiptostudent: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add parent');
      console.error('Error creating parent:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (parentId) => {
    if (window.confirm('Are you sure you want to delete this parent?')) {
      setLoading(true);
      setError(null);
      try {
        await parentService.deleteParent(parentId);
        setParents((prev) => prev.filter(parent => parent.id !== parentId));
      } catch (err) {
        setError('Failed to delete parent');
        console.error('Error deleting parent:', err);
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
        Add Parent
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Parent</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="username" 
                    value={form.username} 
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
                      <label htmlFor="grade" className="form-label">Phone</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="phone" 
                        value={form.phone} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="parent" className="form-label">Address</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="address" 
                    value={form.address} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="year" className="form-label">Relationship</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="relationshiptostudent" 
                    value={form.relationshiptostudent} 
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
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Address</th>
            <th scope="col">Relationship</th>
            <th scope="col">Date</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {parents.map((parent, index) => (
            <tr key={parent.id || index}>
              <td>{index + 1}</td>
              <td>{parent.username}</td>
              <td>{parent.email}</td>
              <td>{parent.phone}</td>
              <td>{parent.address}</td>
              <td>{parent.relationshiptostudent}</td>
              <td>{parent.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(parent.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}