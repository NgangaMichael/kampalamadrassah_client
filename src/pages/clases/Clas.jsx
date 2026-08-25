import { useState, useEffect } from "react";
import { clasService, gradeService, teacherService } from "../../services/api";
import ClasModal from "./ClasModal";
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { usePermissions } from '../../hooks/usePermissions';

export default function Clas() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const userid = user?.id;
  const { isAdmin } = usePermissions();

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
  const [filterGrade, setFilterGrade] = useState('');
  const [filterTeacher, setFilterTeacher] = useState('');

  const totalClases = clases.length;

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

      // 🔑 Exclude teachers whose designation is "Parent"
      const filteredTeachers = teacherData.filter(
        (t) => t.designation?.toLowerCase() !== "parent"
      );

      setClases(classData);
      setGrades(gradeData);
      setTeachers(filteredTeachers);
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
    if (!String(form.clas || "").trim()) {
    toast.error("Class name is required");
    return;
  }

  // For IDs (Grade and Teacher), just check if they are present. 
  // IDs don't need trimming.
  if (!form.grade) {
    toast.error("Grade is required");
    return;
  }

  if (!form.classteacher) {
    toast.error("Class teacher is required");
    return;
  }
  // if (!form.clas.trim()) {
  //   toast.error("Class name is required");
  //   return;
  // }
  // if (!form.grade.trim()) {
  //   toast.error("Grade is required");
  //   return;
  // }
  // if (!form.classteacher.trim()) {
  //   toast.error("Class teacher is required");
  //   return;
  // }
  setLoading(true);
  try {
    if (editingId) {
      await clasService.updateClas(editingId, form);
      // ✅ Re-fetch the entire list to get gradeData hydrated
      const updatedList = await clasService.getAllClases();
      setClases(updatedList);
      toast.success('Clas Updated successfully!');
    } else {
      await clasService.createClases(form);
      // re-fetch list so you always get gradeData hydrated
      const updatedList = await clasService.getAllClases();
      setClases(updatedList);
      toast.success('Clas added successfully!');
    }
    setForm({ clas: "", grade: "", classteacher: "", madrasahid: madrasahId });
    setEditingId(null);
    document.getElementById("closeModalBtn")?.click();
  } catch (err) {
    console.log(err);
    toast.error('Error saving class');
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
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  // const handleSoftDelete = async (id) => {
  //   if (window.confirm("Delete this class?")) {
  //     setLoading(true);
  //     try {
  //       await clasService.softdelete(id, {userid});
  //       setClases((prev) => prev.filter((c) => c.id !== id));
  //       toast.success('Clas Deleted successfully!');
  //     } catch (err) {
  //       toast.error('Error Deleting Clas');
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  // };

  const filteredClases = clases.filter((c) => {
    const matchSearch = c.clas.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGrade = filterGrade ? c.grade === filterGrade : true;
    const matchTeacher = filterTeacher ? c.classteacher === filterTeacher : true;
    
    return matchSearch && matchGrade && matchTeacher;
  });


  return (
    <div>
        <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Clas List</h6>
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

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search class..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          /> 

          <div className="d-flex gap-2 float-end">
            <select
              className="form-select form-select-sm"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
            >
              <option value="">All Grades</option>
              {grades.map((g) => (
                <option key={g.id} value={g.gradename}>{g.gradename}</option>
              ))}
            </select>

            <select
              className="form-select form-select-sm"
              value={filterTeacher}
              onChange={(e) => setFilterTeacher(e.target.value)}
            >
              <option value="">All Teachers</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.username}>{t.username}</option>
              ))}
            </select>
          </div>


          <div className=''>
            <p className="my-1">Total number of Classes: <span className="fw-bold">{totalClases}</span></p>
          </div>
        </div>
      </div>

      <ClasModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
        grades={grades}
        teachers={teachers}
      />

      {loading && <div className="text-center">Loading...</div>}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Class</th>
            <th>Band</th>
            <th>Class Teacher</th>
            {/* <th>Total Students</th> */}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClases.length > 0 ? (
          filteredClases.map((c, i) => (
            <tr key={c.id}>
              <td>{i + 1}</td>
              <td>{c.clas}</td>
              <td>{c.gradeData.gradename}</td>
              <td>{c.teacherData.username}</td>
              {/* <td>{c.totalstudents}</td> */}
              <td>
                <Link to={`/clasdetails/${c.id}`}>
                  <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                </Link>
                <i
                  className="fa-solid fa-pen-to-square mx-1"
                  data-bs-toggle="modal"
                  data-bs-target="#clasModal"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    // 1. We look through your teachers list to find the one that matches 
                    // the name or ID currently saved in the class (c.classteacher)
                    const teacherObj = teachers.find(t => 
                      t.username === c.classteacher || t.id === c.classteacher
                    );

                    setForm({
                      clas: c.clas,
                      grade: c.grade, // Make sure this is also the ID
                      // 2. IMPORTANT: Set the form to use the ID, not the name
                      classteacher: teacherObj ? String(teacherObj.id) : "", 
                      madrasahid: madrasahId
                    });
                    setEditingId(c.id);
                  }}
                  // onClick={() => {
                  //   const teacherObj = teachers.find(t => t.username === c.classteacher);
                  //   setForm({
                  //     clas: String(c.clas || ""),
                  //     grade: String(c.grade || ""),  // This should already be the ID
                  //     classteacher: String(teacherObj?.id || ""),  // ✅ Use teacher ID, not username
                  //     madrasahid: madrasahId
                  //   });
                  //   setEditingId(c.id);
                  // }}

                ></i>
                
                <i className="fa-solid fa-trash" style={{ cursor: "pointer" }} onClick={() => handleDelete(c.id)}></i>
                
                {/* <i className="fa-solid fa-trash" style={{ cursor: "pointer" }} onClick={() => handleSoftDelete(c.id)}></i> */}
              </td>
            </tr>
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
                No Classes found.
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
