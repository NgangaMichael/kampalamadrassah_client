import { useState, useEffect } from 'react';
import { schoolfeeService } from '../../services/api';
import SchoolfeeModal from './SchoolfeeModal';
import { studentService, parentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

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
    // balance: '',
    studentId: '',
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [filterTerm, setFilterTerm] = useState('');
  const [filterParent, setFilterParent] = useState('');

  const totalStudents = students.length;
  const paidFee = schoolfees.reduce((acc, fee) => acc + Number(fee.amount || 0), 0);
  const balanceFee = schoolfees.reduce((acc, fee) => acc + Number(fee.balance || 0), 0);

  useEffect(() => {
    const fetchSchoolfees = async () => {
      setLoading(true);
      try {
        const data = await schoolfeeService.getAllSchoolfees();
        setSchoolfees(data);
      } catch (err) {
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
    const requiredFields = [
      { key: 'student', label: 'Student' },
      { key: 'amount', label: 'Amount' },
      { key: 'term', label: 'Term' },
      { key: 'year', label: 'Year' },
      { key: 'parent', label: 'Parent' },
      // { key: 'balance', label: 'Balance' },
    ];

    const missingFields = requiredFields.filter(field => !form[field.key]?.toString().trim());

    if (missingFields.length > 0) {
      const missingLabels = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingLabels}`);
      return;
    }

  setLoading(true);

  try {
    if (editingId) {
      const updated = await schoolfeeService.updateSchoolfee(editingId, form);
        setSchoolfees((prev) =>
          prev.map((fee) => (fee.id === editingId ? updated : fee))
        );
        toast.success('Fee Updated successfully!');
      } else {
        const newSchoolfee = await schoolfeeService.createSchoolfees(form);
        setSchoolfees((prev) => [...prev, newSchoolfee]);
        toast.success('Fee added successfully!');
      }

      // Reset form
      setForm({ student: '', amount: '', term: '', year: '', parent: '', studentId: '', madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      toast.error('Error Adding/Updating Fee');
      console.error('Error submitting schoolfee:', err);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (schoolfeeId) => {
    if (window.confirm('Are you sure you want to delete this schoolfee?')) {
      setLoading(true);
      try {
        await schoolfeeService.deleteSchoolfee(schoolfeeId);
        setSchoolfees((prev) => prev.filter(schoolfee => schoolfee.id !== schoolfeeId));
        toast.success('Fee Deleted successfully!');
      } catch (err) {
        toast.success('Error Deleting Fee');
        console.error('Error deleting schoolfee:', err);
      } finally {
        setLoading(false);
      }
    }
  };

const generateFeeNote = (schoolfee) => {
  const doc = new jsPDF();

  // Header - Logo & Title
  doc.setFontSize(16);
  doc.text('Haydari Madrasah Nairobi', 105, 20, { align: 'center' });
  doc.setFontSize(10);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 190, 10, { align: 'right' });

  // File details
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 255);
  doc.text(`FEE NOTE - 1444`, 105, 35, { align: 'center' });

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.text(`File Number: ${schoolfee.fileNumber || 'N/A'}`, 20, 50);
  doc.text(`Student Name: ${schoolfee.student}`, 20, 60);
  doc.text(`Class: ${schoolfee.class || 'N/A'}`, 20, 70);
  doc.text(`Fees: ${schoolfee.amount}/-`, 20, 80);

  // Main note text
  const noteText = `The Madrasah incurs a cost per child of Ksh. 20,000 per annum. 
All Parents are requested to make a minimum payment of Ksh. 10,000 per child, 
and make their best effort to pay the full amount to enable our Madrasah conduct classes smoothly.`;
  doc.setFontSize(10);
  doc.text(noteText, 20, 95, { maxWidth: 170 });

  // Conditional balance message
  let balanceMsg = '';
  if (Number(schoolfee.balance) > 0) {
    balanceMsg = `Balance of Ksh. ${schoolfee.balance} should be cleared.`;
  } else {
    balanceMsg = `Fee cleared. Thank you.`;
  }
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 255);
  doc.text(balanceMsg, 20, 120);

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(0, 0, 0);
  doc.text(`If you have already cleared your dues, kindly get in touch with HMN Admin on hmn@saaj.co.ke to update our records.`, 20, 140, { maxWidth: 170 });

  // Save or print
  doc.save(`Fee_Note_${schoolfee.student}.pdf`);
};


  return (
    <div>

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Fees List</h6>
          <Link to='/expenses'>
            <button className="btn btn-sm btn-light float-end mx-1">Expenses</button>
          </Link>
          <button
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            onClick={() => {
              setForm({ student: '', amount: '', term: '', year: '', parent: '', studentId: '', madrasahid: madrasahId });
              setEditingId(null);
            }}
            disabled={loading}
          >
            Pay Schoolfee
          </button>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
            <select
              className="form-select form-select-sm w-auto"
              value={filterTerm}
              onChange={(e) => setFilterTerm(e.target.value)}
            >
              <option value="">All Terms</option>
              <option value="Term 1">Term 1</option>
              <option value="Term 2">Term 2</option>
              <option value="Term 3">Term 3</option>
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterParent}
              onChange={(e) => setFilterParent(e.target.value)}
            >
              <option value="">All Parents</option>
              {parents.map((parent) => (
                <option key={parent.id} value={parent.username}>
                  {parent.username}
                </option>
              ))}
            </select>
          </div>

          <div className=''>
            <p className="my-1">Total number of Students: <span className="fw-bold">{totalStudents}</span></p>
            <p className="my-1">Cumulative Paid Fees: <span className="fw-bold">{paidFee}</span></p>
            <p className="my-1">Cumulative Fees Balance: <span className="fw-bold">{balanceFee}</span></p>
          </div>
        </div>
      </div>

      <SchoolfeeModal 
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        students={students}
        parents={parents}
      />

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
          {schoolfees.length > 0 ? (
          schoolfees
            .filter((fee) => 
              fee.student?.toLowerCase().includes(searchTerm.toLowerCase()) &&
              (filterTerm ? fee.term === filterTerm : true) &&
              (filterParent ? fee.parent === filterParent : true)
            )
            .map((schoolfee, index) => (
            <tr key={schoolfee.id || index}>
              <td>{index + 1}</td>
              <td>{schoolfee.student}</td>
              <td>{schoolfee.amount}</td>
              <td>{schoolfee.term}</td>
              <td>{schoolfee.year}</td>
              <td>{schoolfee.parent}</td>
              <td
                style={{
                  color:
                    Number(schoolfee.balance) < 0
                      ? "green"
                      : Number(schoolfee.balance) > 0
                      ? "red"
                      : "black"
                }}
              >
                {schoolfee.balance}
              </td>
              <td>{schoolfee.createdAt?.substring(0, 10)}</td>
              <td>
                <Link to={`/schoolfeedetails/${schoolfee.studentId}`}>
                  <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                </Link>
                <i 
                  className="fa-solid fa-print mx-2" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => generateFeeNote(schoolfee)}
                ></i>

                {/* <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i> */}
                
                  <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      student: schoolfee.student,
                      studentId: schoolfee.studentId, // <-- add this
                      amount: schoolfee.amount,
                      term: schoolfee.term,
                      year: schoolfee.year,
                      parent: schoolfee.parent,
                      // balance: schoolfee.balance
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
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
                No Fees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}
