import { useState, useEffect } from 'react';
import { parentService } from '../../services/api';
import ParentModal from './ParentModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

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
    password: '',
    relationshiptostudent: '',
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [filterRelationship, setFilterRelationship] = useState('');

  const totalParents = parents.length;

  // Fetch parents from API
  useEffect(() => {
    const fetchParents = async () => {
      setLoading(true);
      try {
        const data = await parentService.getAllParents();
        setParents(data);
      } catch (err) {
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
    const requiredFields = [
      { key: 'username', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'address', label: 'Address' },
      { key: 'password', label: 'Password' },
      { key: 'relationshiptostudent', label: 'Relationship to Student' }
    ];

    const missingFields = requiredFields.filter(
      field => !(form[field.key] && String(form[field.key]).trim().length)
    );

    if (missingFields.length > 0) {
      const missingNames = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);
    try {
      if (editingParentId) {
        const updatedParent = await parentService.updateParent(editingParentId, form);
        setParents((prev) =>
          prev.map((p) => (p.id === editingParentId ? updatedParent : p))
        );
        toast.success("Parent Updated Successfully");
      } else {
        const newParent = await parentService.createParents(form);
        setParents((prev) => [...prev, newParent]);
        toast.success("Parent Created Successfully");
      }

      setForm({ username: '', email: '', phone: '', password: '', address: '', relationshiptostudent: '', madrasahid: madrasahId });
      setEditingParentId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      console.error('Error in parent submit:', err);

      const errorMessage = 
        err.response?.data?.error || 
        err.response?.data?.message || 
        err.message || 
        "An unexpected error occurred. Please try again.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (parentId) => {
    if (window.confirm('Are you sure you want to delete this parent?')) {
      setLoading(true);
      try {
        await parentService.deleteParent(parentId);
        setParents((prev) => prev.filter(parent => parent.id !== parentId));
        toast.success("Parent Deleted Succesfully");
      } catch (err) {
        toast.error("Error Deleting Parent");
        console.error('Error deleting parent:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredParents = parents.filter((p) => {
    const matchName = p.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRelationship = filterRelationship ? p.relationshiptostudent === filterRelationship : true;
    return matchName && matchRelationship;
  });

  return (
    <div>  
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Parents List</h6>
          <button 
              type="button" 
              className="btn btn-light btn-sm float-end" 
              data-bs-toggle="modal" 
              data-bs-target="#exampleModal"
              disabled={loading}
              onClick={() => {
                setForm({ username: '', email: '', phone: '', password: '', address: '', relationshiptostudent: '', madrasahid: madrasahId });
                setEditingParentId(null);
              }}
            >
              Add Parent
          </button>

          <input
            type="text"
            className="form-control form-control-sm float-end w-25 mx-1"
            placeholder="Search by parent name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="form-select form-select-sm w-auto mx-1 float-end"
            value={filterRelationship}
            onChange={(e) => setFilterRelationship(e.target.value)}
          >
            <option value="">All Relationships</option>
            <option value="Father">Father</option>
            <option value="Mother">Mother</option>
            <option value="Guardian">Guardian</option>
            <option value="Uncle">Uncle</option>
          </select>

          <div>
            <p className="my-1">Total number of Parents: <span className="fw-bold">{totalParents}</span></p>
          </div>
        </div>
      </div>

      <ParentModal
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
        isEditing={!!editingParentId}
      />

      {/* Scrollable Container for Table */}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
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
            {filteredParents.length > 0 ? (
            filteredParents.map((parent, index) => (
              <tr key={parent.id || index}>
                <td>{index + 1}</td>
                <td>{parent.username}</td>
                <td>{parent.email}</td>
                <td>{parent.phone}</td>
                <td>{parent.address}</td>
                <td>{parent.relationshiptostudent}</td>
                <td>{parent.createdAt?.substring(0, 10)}</td>
                <td>
                  <Link to={`/parentdetails/${parent.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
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
                        password: "",
                        relationshiptostudent: parent.relationshiptostudent,
                        madrasahid: madrasahId,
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
            ))): (
              <tr>
                <td colSpan="8" className="text-center">
                  No Parents found.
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