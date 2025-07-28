import { useState, useEffect } from 'react';
import { parentService } from '../../services/api';
import ParentModal from './ParentModal';
import { useAuth } from '../../context/AuthContext';

export default function Parents() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [editingParentId, setEditingParentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [parents, setParents] = useState([]);
  const [form, setForm] = useState({
    username: '',
    email: '',
    phone: '',
    address: '',
    relationshiptostudent: '',
    madrasahid: madrasahId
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
      if (editingParentId) {
        // ✅ UPDATE
        const updatedParent = await parentService.updateParent(editingParentId, form);
        setParents((prev) =>
          prev.map((p) => (p.id === editingParentId ? updatedParent : p))
        );
      } else {
        // ✅ CREATE
        const newParent = await parentService.createParents(form);
        setParents((prev) => [...prev, newParent]);
      }

      // ✅ Reset form and editing mode
      setForm({ username: '', email: '', phone: '', address: '', relationshiptostudent: '', madrasahid: madrasahId });
      setEditingParentId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError(editingParentId ? 'Failed to update parent' : 'Failed to add parent');
      console.error('Error in parent submit:', err);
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

  const filteredParents = parents.filter((p) =>
    p.username.toLowerCase().includes(searchTerm.toLowerCase())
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
        className="form-control form-control-sm float-end w-25 mx-1"
        placeholder="Search by parent name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button 
        type="button" 
        className="btn btn-light btn-sm float-end" 
        data-bs-toggle="modal" 
        data-bs-target="#exampleModal"
        disabled={loading}
        onClick={() => {
          setForm({ username: '', email: '', phone: '', address: '', relationshiptostudent: '', madrasahid: madrasahId });
          setEditingParentId(parent.id);
        }}
      >
        Add Parent
      </button>


      <ParentModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingParentId}
      />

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
          {filteredParents.map((parent, index) => (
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
                {/* <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i> */}
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      username: parent.username,
                      email: parent.email,
                      phone: parent.phone,
                      address: parent.address,
                      relationshiptostudent: parent.relationshiptostudent,
                    });
                    setEditingParentId(parent.id);
                  }}
                ></i>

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