import { useState, useEffect } from "react";
import { gradeService } from "../../services/api";
import GradeModal from "./GradeModal";
import { useAuth } from '../../context/AuthContext';

export default function Grade() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [grades, setGrades] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ gradename: "", fees: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch grades
  useEffect(() => {
    const fetchGrades = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await gradeService.getAllGrades();
        setGrades(data);
      } catch (err) {
        setError("Failed to fetch grades");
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
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        const updatedGrade = await gradeService.updateGrade(editingId, form);
        setGrades((prev) => prev.map((g) => (g.id === editingId ? updatedGrade : g)));
      } else {
        const newGrade = await gradeService.createGrades(form);
        setGrades((prev) => [...prev, newGrade]);
      }
      setForm({ gradename: "", fees: "", madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      setError(editingId ? "Failed to update grade" : "Failed to add grade");
      console.error("Error submitting grade:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (gradeId) => {
    if (window.confirm("Are you sure you want to delete this grade?")) {
      setLoading(true);
      try {
        await gradeService.deleteGrade(gradeId);
        setGrades((prev) => prev.filter((grade) => grade.id !== gradeId));
      } catch (err) {
        setError("Failed to delete grade");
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
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

        <input
          type="text"
          className="form-control form-control-sm w-25 float-end mx-1"
          placeholder="Search by grade name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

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
          Add Grade
        </button>

      <GradeModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
      />

      <h6>Grades List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Grade</th>
            <th>Fees</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredGrades.map((grade, index) => (
            <tr key={grade.id || index}>
              <td>{index + 1}</td>
              <td>{grade.gradename}</td>
              <td>{grade.fees}</td>
              <td>{grade.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}
