import { useEffect, useState } from 'react';
import { expenseService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { exportToExcel } from "../../utils/exportToExcel";

export default function Expensereport() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const personId = user?.id; // Person automatically from Auth

  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Fetch expenses
  useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const allExpenses = await expenseService.getAllExpenses();
      const incomeOnly = allExpenses.filter(item => item.type === "expense");
      setExpenses(incomeOnly);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  const filteredExpenses = expenses.filter((item) => {
  const matchesSearch =
    item.category?.toLowerCase().includes(search.toLowerCase()) ||
    item.description?.toLowerCase().includes(search.toLowerCase());

  const expenseDate = new Date(item.createdAt);

  const from = fromDate ? new Date(fromDate) : null;
  const to = toDate ? new Date(toDate + "T23:59:59") : null;

  const matchesFromDate = from ? expenseDate >= from : true;
  const matchesToDate = to ? expenseDate <= to : true;

  return matchesSearch && matchesFromDate && matchesToDate;
});


    const totalExpenses = filteredExpenses.length;

    const handleExportReport = () => {
    if (filteredExpenses.length === 0) {
        toast.error("No expenses found to export");
        return;
    }

    const reportData = filteredExpenses.map((item, index) => ({
        "#": index + 1,
        Category: item.category,
        Description: item.description,
        Amount: item.amount,
        "Payment Method": item.paymentmethod,
        "Paid To": item.paidto,
        Date: item.createdAt?.substring(0, 10),
    }));

    exportToExcel(reportData, "Expense_Report");
    };

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span><i className="fa-solid fa-circle-dot"></i></span> Expenses List
          </h6>

          <button
            className="btn btn-sm btn-success float-end mx-1"
            onClick={handleExportReport}
          >
            Export Expense Report
          </button>
          <div>
            <p className="my-1">Total number of Expenses: <span className="fw-bold">{totalExpenses}</span></p>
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
      </div>

      <h6>Expenses</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Payment Method</th>
            <th>Paid to</th>
            {/* <th>Status</th> */}
            {/* <th>Person</th> */}
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredExpenses.length > 0 ? (
          filteredExpenses.map((expense, index) => (
            <tr key={expense.id || index}>
              <td>{index + 1}</td>
              <td>{expense.category}</td>
              <td>{expense.description}</td>
              <td>{expense.amount}</td>
              <td>{expense.paymentmethod}</td>
              <td>{expense.paidto}</td>
              {/* <td>{expense.status}</td> */}
              {/* <td>{expense.person}</td> */}
              <td>{expense.createdAt?.substring(0, 10)}</td>
            </tr>
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
                No Expenses found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}
