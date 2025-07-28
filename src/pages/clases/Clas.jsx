import { useState, useEffect } from "react";
import { clasService, gradeService, teacherService } from "../../services/api";
import ClasModal from "./ClasModal";
import { useAuth } from '../../context/AuthContext';

export default function Clas() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [clases, setClases] = useState([]);
  const [grades, setGrades] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    clas: "",
    grade: "",
    classteacher: "",
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch classes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [classData, gradeData, teacherData] = await Promise.all([
          clasService.getAllClases(),
          gradeService.getAllGrades(),
          teacherService.getAllTeachers(),
        ]);
        setClases(classData);
        setGrades(gradeData);
        setTeachers(teacherData);
      } catch (err) {
        setError("Failed to load data");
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
    setLoading(true);
    try {
      if (editingId) {
        const updatedClas = await clasService.updateClas(editingId, form);
        setClases((prev) => prev.map((c) => (c.id === editingId ? updatedClas : c)));
      } else {
        const newClas = await clasService.createClases(form);
        setClases((prev) => [...prev, newClas]);
      }
      setForm({ clas: "", grade: "", classteacher: "", madrasahid: madrasahId });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      setError(editingId ? "Failed to update class" : "Failed to add class");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this class?")) {
      setLoading(true);
      try {
        await clasService.deleteClas(id);
        setClases((prev) => prev.filter((c) => c.id !== id));
      } catch (err) {
        setError("Failed to delete class");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredClases = clases.filter((c) => c.clas.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

        <input
          type="text"
          className="form-control form-control-sm w-25 float-end mx-1"
          placeholder="Search class..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        /> 

        <button
          className="btn btn-sm btn-light float-end "
          data-bs-toggle="modal"
          data-bs-target="#clasModal"
          onClick={() => {
            setForm({ clas: "", grade: "", classteacher: "", madrasahid: madrasahId});
            setEditingId(null);
          }}
        >
          Add Class
        </button>

      <ClasModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
        grades={grades}
        teachers={teachers}
      />

      <h6>Classes List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Class</th>
            <th>Grade</th>
            <th>Class Teacher</th>
            <th>Total Students</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClases.map((c, i) => (
            <tr key={c.id}>
              <td>{i + 1}</td>
              <td>{c.clas}</td>
              <td>{c.grade}</td>
              <td>{c.classteacher}</td>
              <td>{c.totalstudents}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  data-bs-toggle="modal"
                  data-bs-target="#clasModal"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setForm({ clas: c.clas, grade: c.grade, classteacher: c.classteacher

                     });
                    setEditingId(c.id);
                  }}
                ></i>
                <i className="fa-solid fa-trash" style={{ cursor: "pointer" }} onClick={() => handleDelete(c.id)}></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
