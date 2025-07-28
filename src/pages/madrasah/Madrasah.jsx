import { useState, useEffect } from "react";
import { madrasahService } from "../../services/api";
import MadrasahModal from "./MadrasahModel";
import TeacherModal from "./TeacherModal";

export default function Madrasah() {
  const [madrasahs, setMadrasahs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", location: "", city: "", country: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const [teacherForm, setTeacherForm] = useState({
    username: "",
    email: "",
    password: "",
    designation: "",
    madrasahId: "", // Important: to associate with a madrasah
  });

  const [isEditingTeacher, setIsEditingTeacher] = useState(false);


  // Fetch madrasahs
  useEffect(() => {
    const fetchMadrasahs = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await madrasahService.getAllMadrasahs();
        setMadrasahs(data);
      } catch (err) {
        setError("Failed to fetch madrasahs");
        console.error("Error fetching madrasahs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMadrasahs();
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
        const updatedMadrasah = await madrasahService.updateMadrasah(editingId, form);
        setMadrasahs((prev) => prev.map((g) => (g.id === editingId ? updatedMadrasah : g)));
      } else {
        const newMadrasah = await madrasahService.createMadrasahs(form);
        setMadrasahs((prev) => [...prev, newMadrasah]);
      }
      setForm({ name: "", location: "", city: "", country: "" });
      setEditingId(null);
      document.getElementById("closeModalBtn")?.click();
    } catch (err) {
      setError(editingId ? "Failed to update madrasah" : "Failed to add madrasah");
      console.error("Error submitting madrasah:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (madrasahId) => {
    if (window.confirm("Are you sure you want to delete this madrasah?")) {
      setLoading(true);
      try {
        await madrasahService.deleteMadrasah(madrasahId);
        setMadrasahs((prev) => prev.filter((madrasah) => madrasah.id !== madrasahId));
      } catch (err) {
        setError("Failed to delete madrasah");
        console.error("Error deleting madrasah:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredMadrasahs = madrasahs.filter((madrasah) =>
    madrasah.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenTeacherModal = (madrasahId) => {
    setTeacherForm({
      username: "",
      email: "",
      password: "",
      designation: "",
      madrasahId, // assign selected madrasah ID here
    });
    setIsEditingTeacher(false);
    // Trigger modal manually
    const modal = new bootstrap.Modal(document.getElementById("teacherModal"));
    modal.show();
  };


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
          placeholder="Search by madrasah name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button
          className="btn btn-sm btn-light float-end"
          data-bs-toggle="modal"
          data-bs-target="#madrasahModal"
          onClick={() => {
            setForm({ name: "", location: "", city: "", country: "" });
            setEditingId(null);
          }}
          disabled={loading}
        >
          Add Madrasah
        </button>

      <MadrasahModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
      />

      <TeacherModal
        form={teacherForm}
        onChange={(e) => {
          const { id, value } = e.target;
          setTeacherForm((prev) => ({ ...prev, [id]: value }));
        }}
        onSubmit={async () => {
          try {
            setLoading(true);
            await madrasahService.createTeacher(teacherForm); // Adjust as per your API
            setTeacherForm({
              username: "",
              email: "",
              password: "",
              designation: "",
              madrasahId: "",
            });
            const closeBtn = document.querySelector("#teacherModal .btn-close");
            if (closeBtn) closeBtn.click();
          } catch (err) {
            setError("Failed to add teacher");
            console.error(err);
          } finally {
            setLoading(false);
          }
        }}
        loading={loading}
        isEditing={isEditingTeacher}
      />


      <h6>Madrasahs List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Madrasah</th>
            <th>Location</th>
            <th>City</th>
            <th>Country</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredMadrasahs.map((madrasah, index) => (
            <tr key={madrasah.id || index}>
              <td>{index + 1}</td>
              <td>{madrasah.name}</td>
              <td>{madrasah.location}</td>
              <td>{madrasah.city}</td>
              <td>{madrasah.country}</td>
              <td>{madrasah.createdAt?.substring(0, 10)}</td>
              <td>
                <i
                  className="fa-solid fa-plus mx-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleOpenTeacherModal(madrasah.id)}
                ></i>

                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  style={{ cursor: "pointer" }}
                  data-bs-toggle="modal"
                  data-bs-target="#madrasahModal"
                  onClick={() => {
                    setForm({ name: madrasah.name, location: madrasah.location, city: madrasah.city, country: madrasah.country });
                    setEditingId(madrasah.id);
                  }}
                ></i>
                <i
                  className="fa-solid fa-trash ms-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDelete(madrasah.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
