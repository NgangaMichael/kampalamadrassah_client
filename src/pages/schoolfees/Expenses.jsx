import { useEffect, useState } from 'react';
import { expenseService } from '../../services/api';
import ExpenseModal from './ExpenseModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { exportToExcel } from "../../utils/exportToExcel";

export default function Expense() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
    const personId = user?.id; // Person automatically from Auth

  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    category: '',
    description: '',
    amount: '',
    paymentmethod: '',
    paidto: '',
    status: 0,
    type: 'expense',
    person: personId,
    madrasahid: madrasahId
  });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const totalExpenses = expenses.length;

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


  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    const requiredFields = [
      { key: 'category', label: 'Category' },
      { key: 'description', label: 'Description' },
      { key: 'amount', label: 'Amount' },
      { key: 'paymentmethod', label: 'Payment Method' },
      { key: 'paidto', label: 'Paid To' },
      // { key: 'status', label: 'Status' },
      // { key: 'person', label: 'Person' }
    ];

    const missingFields = requiredFields.filter(field => !form[field.key]?.toString().trim());

    if (missingFields.length > 0) {
      const missingNames = missingFields.map(field => field.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        const updated = await expenseService.updateExpense(editingId, form);
        setExpenses((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
        toast.success("Expense Updated Successfully");
      } else {
        const created = await expenseService.createExpenses(form);
        setExpenses((prev) => [...prev, created]);
        toast.success("Expense Added Successfully");
      }

      setForm({
        category: '',
        description: '',
        amount: '',
        paymentmethod: '',
        paidto: '',
        status: 0,
        type: 'expense',
        person: personId,
        madrasahid: madrasahId
      });
      setEditingId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      toast.error("Error Creating/Updating Expense");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;
    setLoading(true);
    try {
      await expenseService.deleteExpense(id);
      setExpenses((prev) => prev.filter((s) => s.id !== id));
      toast.success("Expense Deleted Successfully");
    } catch (err) {
      toast.error("Error Deleting Expense");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredExpenses = expenses.filter((s) =>
    s.category?.toLowerCase().includes(search.toLowerCase()) ||
    s.description?.toLowerCase().includes(search.toLowerCase())
  );

  const handleExportReport = () => {
  if (expenses.length === 0) {
    toast.error("No expenses found to export");
    return;
  }

  const reportData = expenses.map((item, index) => ({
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
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            onClick={() => {
              setForm({
                category: '',
                description: '',
                amount: '',
                paymentmethod: '',
                paidto: '',
                status: '',
                type: 'expense',
                person: '',
                madrasahid: madrasahId
              });
              setEditingId(null);
            }}
            disabled={loading}
          >
            Add Expense
          </button>

          <button
            className="btn btn-sm btn-success float-end mx-1"
            onClick={handleExportReport}
          >
            Export Expense Report
          </button>

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search expense"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div>
            <p className="my-1">Total number of Expenses: <span className="fw-bold">{totalExpenses}</span></p>
          </div>

          <ExpenseModal
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            loading={loading}
            isEditing={!!editingId}
          />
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
            <th>Actions</th>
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
              <td>
                {/* <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i> */}
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: 'pointer' }}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => {
                    setForm({
                      category: expense.category,
                      description: expense.description,
                      amount: expense.amount,
                      paymentmethod: expense.paymentmethod,
                      paidto: expense.paidto,
                      status: 0,
                      type: 'expense',
                      person: personId,
                      madrasahid: madrasahId
                    });
                    setEditingId(expense.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleDelete(expense.id)}
                ></i>
              </td>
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
