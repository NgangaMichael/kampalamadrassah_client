import { useState, useEffect, useRef } from 'react';
import { studentService } from '../../services/api';
import { parentService } from '../../services/api';
import { gradeService } from '../../services/api';
import { clasService } from '../../services/api';
import StudentModal from './StudentModal';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function Students() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const designation = user?.designation;
  const parentname = user?.username;

  console.log(user);

  const fileInputRef = useRef(null); // Ref to manage the hidden file upload element
  const [uploading, setUploading] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    dob: '',  
    doadm: '',
    grade: '',
    parent: '',
    parent2: '',
    clas: '',
    year: '',
    term: '',
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [grades, setGrades] = useState([]);
  const [parents, setParents] = useState([]);
  const [clases, setClases] = useState([]);

  const totalStudents = students.length;
  const totalGrades = grades.length;
  const totalClasses = clases.length;

  const [filterGrade, setFilterGrade] = useState('');
  const [filterClas, setFilterClas] = useState('');
  const [filterGender, setFilterGender] = useState('');

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [gradesData, parentsData, clasesData] = await Promise.all([
          gradeService.getAllGrades(),
          parentService.getAllParents(),
          clasService.getAllClases(),
        ]);

        setGrades(gradesData);
        setParents(parentsData);
        setClases(clasesData);
      } catch (err) {
        console.error('Error fetching dropdown data:', err);
      }
    };

    fetchDropdownData();
  }, []);

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const data = await studentService.getAllStudents();
        setStudents(data);
      } catch (err) {
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleCsvUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file extension
    if (!file.name.endsWith('.csv')) {
      toast.error('Please upload a valid CSV file.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    if (madrasahId) {
      formData.append('madrasahid', madrasahId);
    }

    setUploading(true);
    try {
      await studentService.uploadStudents(formData);
      toast.success('Bulk Students Uploaded Successfully');
      
      // Refresh list
      const refreshed = await studentService.getAllStudents();
      setStudents(refreshed);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Error uploading CSV file';
      toast.error(errorMsg);
      console.error('Error uploading CSV:', err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = ''; // Reset input selection
    }
  };

  const handleSubmit = async () => {
    const requiredFields = [
      { key: 'name', label: 'Name' },
      { key: 'age', label: 'Age' },
      { key: 'gender', label: 'Gender' },
    ];

    // Rest of relational fields validation left out intentionally 
    // to allow empty state for bulk records or incomplete modal submissions
    const missingFields = requiredFields.filter(
      (field) => String(form[field.key] ?? '').trim() === ''
    );

    if (missingFields.length > 0) {
      const missingNames = missingFields.map((field) => field.label).join(', ');
      toast.error(`Missing: ${missingNames}`);
      return;
    }

    setLoading(true);

    try {
      if (editingStudentId) {
        await studentService.updateStudent(editingStudentId, form);
        toast.success("Student Updated Successfully");
      } else {
        await studentService.createStudent(form);
        toast.success("Student Created Successfully");
      }

      const refreshed = await studentService.getAllStudents();
      setStudents(refreshed);

      setForm({ name: '', age: '', gender: '', grade: '', parent: '', parent2: '', clas: '', year: '', term: '', madrasahid: madrasahId });
      setEditingStudentId(null);
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      toast.error("Error Saving Student");
      console.error('Error submitting student form:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setLoading(true);
      try {
        await studentService.deleteStudent(studentId);
        setStudents((prev) => prev.filter(student => student.id !== studentId));
        toast.success("Student Deleted Successfully");
      } catch (err) {
        toast.error("Error Deleting");
        console.error('Error deleting student:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchName = student.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGrade = filterGrade ? student.grade === filterGrade : true;
    const matchClas = filterClas ? student.clas === filterClas : true;
    const matchGender = filterGender ? student.gender === filterGender : true;
    
    const matchParent = designation === "Parent" ? student.parent === parentname : true;

    return matchName && matchGrade && matchClas && matchGender && matchParent;
  });

  return (
    <div>
      {designation === 'Parent' ? " " : <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Student List</h6>
          
          <button
            type="button"
            className="btn btn-light btn-sm float-end ms-1"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            disabled={loading || uploading}
            onClick={() => {
              setForm({ name: '', age: '', gender: '', grade: '', parent: '', parent2: '', clas: '', dob: '', doadm: '', year: '', term: '', madrasahid: madrasahId });
              setEditingStudentId(null);
            }}
          >
            Add Student
          </button>

          {/* CSV File Import Button Trigger */}
          <input 
            type="file"
            ref={fileInputRef}
            onChange={handleCsvUpload}
            accept=".csv"
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="btn btn-dark btn-sm float-end ms-1"
            disabled={loading || uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? 'Importing...' : '📥 Import CSV'}
          </button>

          <input
            type="text"
            className="form-control float-end w-25 mx-1 form-control-sm"
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="d-flex gap-2 float-end">
            <select
              className="form-select form-select-sm w-auto"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
            >
              <option value="">All Grades</option>
              {grades.map((grade) => (
                <option key={grade.id} value={grade.id}>
                  {grade.gradename}
                </option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterClas}
              onChange={(e) => setFilterClas(e.target.value)}
            >
              <option value="">All Classes</option>
              {clases.map((clas) => (
                <option key={clas.id} value={clas.id}>
                  {clas.clas}
                </option>
              ))}
            </select>

            <select
              className="form-select form-select-sm w-auto"
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
            >
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <p className="my-1">Total Students: <span className="fw-bold">{totalStudents}</span></p>
            <p className="my-1">Total Grades: <span className="fw-bold">{totalGrades}</span></p>
            <p className="my-1">Total Classes: <span className="fw-bold">{totalClasses}</span></p>
          </div>
        </div>
      </div> }

      <StudentModal 
        form={form} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
        loading={loading || uploading} 
        grades={grades}
        parents={parents}
        clases={clases}
        isEditing={!!editingStudentId}
      />

      {/* Scrollable Container for Table */}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Parent</th>
              <th>Parent 2</th>
              <th>Grade</th>
              <th>Class</th>
              <th>Term</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr key={student.id || index}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                
                {/* Optional Chaining & Fallbacks 🛡️ */}
                <td>{student.parentData?.username || <span className="text-muted">Unassigned</span>}</td>
                <td>{student.parent2Data?.username || <span className="text-muted">-</span>}</td>
                <td>{student.gradeData?.gradename || <span className="badge bg-warning text-dark">Pending</span>}</td>
                <td>{student.clasData?.clas || <span className="badge bg-warning text-dark">Pending</span>}</td>
                
                <td>{student.term || <span className="text-muted">-</span>}</td>
                <td>{student.createdAt?.substring(0, 10)}</td>
                <td>
                  <Link to={`/studentdetails/${student.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>

                  {designation !== "Parent" && (
                    <>
                      <i
                        className="fa-solid fa-pen-to-square mx-1"
                        style={{ cursor: 'pointer' }}
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        onClick={() => {
                          setForm({
                            name: student.name,
                            age: student.age,
                            gender: student.gender,
                            grade: student.grade || '',
                            parent: student.parent || '',
                            parent2: student.parent2 || '',
                            clas: student.clas || '',
                            term: student.term || '',
                            dob: student.dob || '',
                            doadm: student.doadm || '',
                            year: student.createdAt?.substring(0, 10) || '',
                          });
                          setEditingStudentId(student.id);
                        }}
                      ></i>

                      <i
                        className="fa-solid fa-trash"
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleDelete(student.id)}
                      ></i>
                    </>
                  )}
                </td>
              </tr>))
            ):(
            <tr>
              <td colSpan="11" className="text-center">
                No students found.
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