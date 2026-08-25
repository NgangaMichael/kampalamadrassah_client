import { useState, useEffect } from 'react';
import { schoolfeeService } from '../../services/api';
import { studentService, parentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import autoTable from "jspdf-autotable";
import { exportToExcel } from "../../utils/exportToExcel";

export default function Report() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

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
      await schoolfeeService.updateSchoolfee(editingId, form);
      const updatedList = await schoolfeeService.getAllSchoolfees();
      setSchoolfees(updatedList);
      toast.success('Fee Updated successfully!');
    } else {
      await schoolfeeService.createSchoolfees(form);
      const updatedList = await schoolfeeService.getAllSchoolfees();
      setSchoolfees(updatedList);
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

  // ===== HEADER =====
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("HAYDARI MADRASAH NAIROBI", 105, 15, { align: "center" });

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("P.O Box 12345 - Nairobi, Kenya", 105, 22, { align: "center" });
  doc.text("Tel: +254 700 000000 | Email: hmn@saaj.co.ke", 105, 28, { align: "center" });

  // Horizontal line
  doc.setLineWidth(0.5);
  doc.line(20, 32, 190, 32);

  // ===== TITLE =====
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 150);
  doc.text("FEE NOTE", 105, 42, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 190, 42, { align: "right" });

  // ===== STUDENT INFO TABLE =====
  autoTable(doc, {
    startY: 50,
    theme: "grid",
    styles: { fontSize: 10 },
    headStyles: { fillColor: [0, 0, 150], textColor: 255, halign: "left" },
    body: [
      ["Student Name", schoolfee.studentData.name],
      ["Class", schoolfee.studentData.clasData.clas],
      ["Band", schoolfee.studentData.gradeData.gradename],
      ["File Number", schoolfee.id],
      ["Term", schoolfee.term],
      ["Year", schoolfee.year],
      ["Parent", schoolfee.studentData.parentData.username],
    ],
  });

  // ===== FEES BREAKDOWN TABLE =====
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    styles: { fontSize: 10, halign: "center" },
    head: [["Description", "Amount (Ksh)"]],
    body: [
      ["Fees Paid", schoolfee.amount],
      ["Balance", schoolfee.balance > 0 ? schoolfee.balance : "0"],
      ["Total", Number(schoolfee.amount) + Number(schoolfee.balance || 0)],
    ],
    headStyles: { fillColor: [0, 100, 0], textColor: 255 },
  });

  // ===== NOTE TEXT =====
  const noteText = `The Madrasah incurs a cost per child of Ksh. 20,000 per annum. 
All Parents are requested to make a minimum payment of Ksh. 10,000 per child, 
and make their best effort to pay the full amount to enable our Madrasah 
conduct classes smoothly.`;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(noteText, 20, doc.lastAutoTable.finalY + 15, { maxWidth: 170 });

  // ===== BALANCE / CLEAR MESSAGE =====
  doc.setFont("helvetica", "bold");
  if (Number(schoolfee.balance) > 0) {
    doc.setTextColor(200, 0, 0);
    doc.text(
      `Balance of Ksh. ${schoolfee.balance} should be cleared promptly.`,
      20,
      doc.lastAutoTable.finalY + 40
    );
  } else {
    doc.setTextColor(0, 150, 0);
    doc.text(
      "All fees cleared. Thank you for your support.",
      20,
      doc.lastAutoTable.finalY + 40
    );
  }

  // ===== FOOTER =====
  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(0, 0, 0);
  doc.text(
    "If you have already cleared your dues, kindly get in touch with HMN Admin via email to update our records.",
    105,
    280,
    { align: "center", maxWidth: 180 }
  );

  // ===== SAVE FILE =====
  doc.save(`Fee_Note_${schoolfee.student}.pdf`);
};

const filteredSchoolFees = schoolfees.filter((fee) => {
  const matchesSearch = fee.student
    ?.toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesTerm = filterTerm ? fee.term === filterTerm : true;

  const matchesParent = filterParent
    ? fee.studentData?.parentData?.username === filterParent
    : true;

  const feeDate = new Date(fee.createdAt);
  const from = fromDate ? new Date(fromDate) : null;
  const to = toDate ? new Date(toDate + "T23:59:59") : null;

  const matchesFromDate = from ? feeDate >= from : true;
  const matchesToDate = to ? feeDate <= to : true;

  return (
    matchesSearch &&
    matchesTerm &&
    matchesParent &&
    matchesFromDate &&
    matchesToDate
  );
});

const paidFee = filteredSchoolFees.reduce(
    (acc, fee) => acc + Number(fee.amount || 0),
    0
);

const balanceFee = filteredSchoolFees.reduce(
  (acc, fee) => acc + Number(fee.balance || 0),
  0
);

const totalStudents = new Set(
  filteredSchoolFees.map(fee => fee.studentId)
).size;


const handleExportReport = () => {
  if (filteredSchoolFees.length === 0) {
    toast.error("No fee records to export");
    return;
  }

  const reportData = filteredSchoolFees.map((fee, index) => ({
    "#": index + 1,
    Student: fee.student,
    Amount: fee.amount,
    Term: fee.term,
    Year: fee.year,
    Parent: fee.studentData?.parentData?.username,
    Balance: fee.balance,
    Date: fee.createdAt?.substring(0, 10),
  }));

  exportToExcel(reportData, "School_Fees_Report");
};


  return (
    <div>

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Fees List</h6>
          <Link to='/expensereport'>
            <button className="btn btn-sm btn-light float-end mx-1">Expenses</button>
          </Link>
          <Link to='/incomereport'>
            <button className="btn btn-sm btn-light float-end mx-1">Income</button>
          </Link>

          <button
            className="btn btn-sm btn-success float-end mx-1"
            onClick={handleExportReport}
          >
            Export Report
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

        <div className="row my-2">
  <div className="col-md-3">
    <label className="form-label">From Date</label>
    <input
      type="date"
      className="form-control form-control-sm"
      value={fromDate}
      onChange={(e) => setFromDate(e.target.value)}
    />
  </div>

  <div className="col-md-3">
    <label className="form-label">To Date</label>
    <input
      type="date"
      className="form-control form-control-sm"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
    />
  </div>

  <div className="col-md-3 d-flex align-items-end">
    <button
      className="btn btn-sm btn-secondary"
      onClick={() => {
        setFromDate("");
        setToDate("");
      }}
    >
      Clear Date Filter
    </button>
  </div>
</div>

      </div>

      {loading && <div className="text-center">Loading...</div>}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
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
  {filteredSchoolFees.length > 0 ? (
    filteredSchoolFees.map((schoolfee, index) => (
      <tr key={schoolfee.id || index}>
        <td>{index + 1}</td>
        <td>{schoolfee.student}</td>
        <td>{schoolfee.amount}</td>
        <td>{schoolfee.term}</td>
        <td>{schoolfee.year}</td>
        <td>{schoolfee.studentData?.parentData?.username}</td>

        <td
          style={{
            color:
              Number(schoolfee.balance) < 0
                ? "green"
                : Number(schoolfee.balance) > 0
                ? "red"
                : "black",
          }}
        >
          {schoolfee.balance ?? 0}
        </td>

        <td>{schoolfee.createdAt?.substring(0, 10)}</td>

        <td>
          <Link to={`/schoolfeedetails/${schoolfee.studentId}`}>
            <i
              className="fa-solid fa-eye"
              style={{ cursor: "pointer" }}
            ></i>
          </Link>

          <i
            className="fa-solid fa-print mx-2"
            style={{ cursor: "pointer" }}
            onClick={() => generateFeeNote(schoolfee)}
          ></i>

          {/* <i
            className="fa-solid fa-pen-to-square mx-1"
            style={{ cursor: "pointer" }}
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            onClick={() => {
              setForm({
                student: schoolfee.student,
                studentId: schoolfee.studentId,
                amount: schoolfee.amount,
                term: schoolfee.term,
                year: schoolfee.year,
                parent: schoolfee.parent,
              });
              setEditingId(schoolfee.id);
            }}
          ></i>

          <i
            className="fa-solid fa-trash"
            style={{ cursor: "pointer" }}
            onClick={() => handleDelete(schoolfee.id)}
          ></i> */}
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="9" className="text-center">
        No Fees found.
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
