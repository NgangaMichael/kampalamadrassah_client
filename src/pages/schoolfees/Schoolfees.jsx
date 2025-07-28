import { useState, useEffect } from 'react';
import { schoolfeeService } from '../../services/api';
import SchoolfeeModal from './SchoolfeeModal';
import { studentService, parentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Schoolfees() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);
  const [editingId, setEditingId] = useState(null); // null means creating, otherwise editing
  const [schoolfees, setSchoolfees] = useState([]);
  const [form, setForm] = useState({
    student: '',
    amount: '',
    term: '',
    year: '',
    parent: '',
    balance: '',
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

    useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [studentData, parentData] = await Promise.all([
          studentService.getAllStudents(),
          parentService.getAllParents()
        ]);

        setStudents(studentData);
        setParents(parentData);
      } catch (err) {
        console.error('Error fetching dropdown data:', err);
      }
    };

    fetchDropdownData();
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
    if (editingId) {
      const updated = await schoolfeeService.updateSchoolfee(editingId, form);
        setSchoolfees((prev) =>
          prev.map((fee) => (fee.id === editingId ? updated : fee))
        );
      } else {
        const newSchoolfee = await schoolfeeService.createSchoolfees(form);
        setSchoolfees((prev) => [...prev, newSchoolfee]);
      }

      // Reset form
      setForm({ student: '', amount: '', term: '', year: '', parent: '', balance: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError(editingId ? 'Failed to update schoolfee' : 'Failed to add schoolfee');
      console.error('Error submitting schoolfee:', err);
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
        className="btn btn-sm btn-light float-end"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        onClick={() => {
          setForm({ student: '', amount: '', term: '', year: '', parent: '', balance: '', madrasahid: madrasahId });
          setEditingId(null);
        }}
        disabled={loading}
      >
        Add Schoolfee
      </button>

      <SchoolfeeModal 
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        students={students}
        parents={parents}
      />

      <h6>Schoolfees List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Amount</th>
            <th>Term</th>
            <th>Year</th>
            <th>Parent</th>
            <th>Balance</th>
            <th>Created At</th>
            <th>Actions</th>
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
                {/* <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i> */}
                
                  <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      student: schoolfee.student,
                      amount: schoolfee.amount,
                      term: schoolfee.term,
                      year: schoolfee.year,
                      parent: schoolfee.parent,
                      balance: schoolfee.balance
                    });
                    setEditingId(schoolfee.id);
                  }}
                ></i>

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
