import { useState, useEffect } from "react";
import { gradeService } from "../../services/api";
import GradeModal from "./GradeModal";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { usePermissions } from '../../hooks/usePermissions';

export default function Grade() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const { isAdmin } = usePermissions();

  const [grades, setGrades] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ gradename: "", fees: "" });
  const [loading, setLoading] = useState(false);

  const totalBands = grades.length;
  const cumulativeFees = grades.reduce((acc, grade) => acc + Number(grade.fees || 0), 0);

  // Fetch grades
  useEffect(() => {
    const fetchGrades = async () => {
      setLoading(true);
      try {
        const data = await gradeService.getAllGrades();
        setGrades(data);
      } catch (err) {
        toast.error("Failed to fetch grades, Tray again");
        console.error("Error fetching grades:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGrades();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    if (!form.gradename.trim() || !form.fees.trim()) {
      toast.error("Fill in all required fields");
      return;
    }
    setLoading(true);
    try {
      if (editingId) {
        const updatedGrade = await gradeService.updateGrade(editingId, form);
        setGrades((prev) => prev.map((g) => (g.id === editingId ? updatedGrade : g)));
        toast.success("Band Updated Successfully");
      } else {
        const newGrade = await gradeService.createGrades(form);
        setGrades((prev) => [...prev, newGrade]);
        toast.success("Band Added Successfully");
      }
      setForm({ gradename: "", fees: "", madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      console.log('ndio hii status:', err.message);
      
      // 1. Check if the error has the backend response body hidden inside it (common in modern fetch wrappers)
      if (err.response) {
        try {
          const serverError = await err.response.json();
          toast.error(serverError.error || "An error occurred");
          return;
        } catch (jsonParseErr) {
          // If response body is not JSON, fall through
        }
      }

      // 2. Fallback: If your error utility attached a data object directly
      if (err.data && err.data.error) {
        toast.error(err.data.error);
        return;
      }

      // 3. Last resort fallback to avoid displaying raw generic HTTP codes
      if (err.message && err.message.includes("400")) {
        toast.error("Grade name already exists for this Madrasah.");
      } else {
        toast.error(err.message || "An unexpected error occurred");
      }
      
    } finally {
      setLoading(false);
    }
  };

  // const handleSubmit = async () => {
  //   if (!form.gradename.trim() || !form.fees.trim()) {
  //     toast.error("Fill in all required fields");
  //     return;
  //   }
  //   setLoading(true);
  //   try {
  //     if (editingId) {
  //       const updatedGrade = await gradeService.updateGrade(editingId, form);
  //       setGrades((prev) => prev.map((g) => (g.id === editingId ? updatedGrade : g)));
  //       toast.success("Band Updated Succesfully");
  //     } else {
  //       const newGrade = await gradeService.createGrades(form);
  //       setGrades((prev) => [...prev, newGrade]);
  //       toast.success("Band Added Succesfully");
  //     }
  //     setForm({ gradename: "", fees: "", madrasahid: madrasahId });
  //     setEditingId(null);
  //     document.getElementById("closeModalBtn")?.click();
  //   } catch (err) {
  //     toast.error(err);
  //     console.log('ndio hii', err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleDelete = async (gradeId) => {
    if (window.confirm("Are you sure you want to delete this grade?")) {
      setLoading(true);
      try {
        await gradeService.deleteGrade(gradeId);
        setGrades((prev) => prev.filter((grade) => grade.id !== gradeId));
        toast.success("Band Delete Succesfully");
      } catch (err) {
        toast.error("Band Unable To Delete, Try Again");
        console.error("Error deleting grade:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredGrades = grades.filter((grade) =>
    grade.gradename.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>    
      <GradeModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
      />

      {/* <h6 className="pagetitle">Bands List</h6> */}

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Bands List</h6>
          <button
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#gradeModal"
            onClick={() => {
              setForm({ gradename: "", fees: "", madrasahid: madrasahId });
              setEditingId(null);
            }}
            disabled={loading}
          >
            Add Band
          </button>
          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by grade name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className=''>
            <p className="my-1">Total number of Bands: <span className="fw-bold">{totalBands}</span></p>
            <p className="my-1">Cumulative Fees: <span className="fw-bold">{cumulativeFees.toLocaleString()}</span></p>
          </div>
        </div>
      </div>
      
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Band</th>
            <th>Fees</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredGrades.length > 0 ? (
          filteredGrades.map((grade, index) => (
            <tr key={grade.id || index}>
              <td>{index + 1}</td>
              <td>{grade.gradename}</td>
              <td>{grade.fees}</td>
              <td>{grade.createdAt?.substring(0, 10)}</td>
              <td>
                <Link to={`/gradedetails/${grade.id}`}>
                  <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                </Link>
                
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: "pointer" }}
                  data-bs-toggle="modal"
                  data-bs-target="#gradeModal"
                  onClick={() => {
                    setForm({ gradename: grade.gradename, fees: grade.fees });
                    setEditingId(grade.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash ms-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDelete(grade.id)}
                ></i>
              </td>
            </tr>
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
                No Bands found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    <ToastContainer />
    </div>
  );
}
