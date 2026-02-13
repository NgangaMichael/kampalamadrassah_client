import { useState, useEffect } from 'react';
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

  console.log(user)

  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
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

  const handleSubmit = async () => {
  const requiredFields = [
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age' },
    { key: 'gender', label: 'Gender' },
    { key: 'grade', label: 'Grade' },
    { key: 'parent', label: 'Parent' },
    { key: 'clas', label: 'Class' },
    { key: 'year', label: 'Year' },
    { key: 'term', label: 'Term' },
  ];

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

    // Re-fetch full data (with parentData, gradeData, etc.)
    const refreshed = await studentService.getAllStudents();
    setStudents(refreshed);

    // Reset state
    setForm({ name: '', age: '', gender: '', grade: '', parent: '', clas: '', year: '', term: '', madrasahid: madrasahId });
    setEditingStudentId(null);
    document.getElementById('closeModalBtn')?.click();
  } catch (err) {
    toast.error("Error Creating Student");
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
        toast.success("Student Deleted Succesfully");
      } catch (err) {
        toast.error("Error Deleting");
        console.error('Error deleting student:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  // const filteredStudents = students.filter((student) => {
  //   const matchName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
  //   const matchGrade = filterGrade ? student.grade === filterGrade : true;
  //   const matchClas = filterClas ? student.clas === filterClas : true;
  //   const matchGender = filterGender ? student.gender === filterGender : true;

  //   return matchName && matchGrade && matchClas && matchGender;
  // });

  const filteredStudents = students.filter((student) => {
    const matchName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGrade = filterGrade ? student.grade === filterGrade : true;
    const matchClas = filterClas ? student.clas === filterClas : true;
    const matchGender = filterGender ? student.gender === filterGender : true;
    
    // If user is a parent, only show their own students
    const matchParent =
      designation === "Parent" ? student.parent === parentname : true;

    return matchName && matchGrade && matchClas && matchGender && matchParent;
  });


  return (
    <div>
      {designation === 'Parent' ? " " : <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Student List</h6>
          <button
            type="button"
            className="btn btn-light btn-sm float-end"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            disabled={loading}
            onClick={() => {
              setForm({ name: '', age: '', gender: '', grade: '', parent: '', clas: '', year: '', term: '', madrasahid: madrasahId });
              setEditingStudentId(null);
            }}
          >
            Add Student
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
                <option key={grade.id} value={grade.name}>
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
                <option key={clas.id} value={clas.name}>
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

          <div className=''>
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
        loading={loading} 
        grades={grades}
        parents={parents}
        clases={clases}
        isEditing={!!editingStudentId}
      />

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
              <td>{student.parentData.username}</td>
              <td>{student.parent2Data?.username ? ` ${student.parent2Data.username}` : ''}</td>
              <td>{student.gradeData.gradename}</td>
              <td>{student.clasData.clas}</td>
              <td>{student.term}</td>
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
                          grade: student.grade,
                          parent: student.parent,
                          parent2: student.parent2 || '',
                          clas: student.clas,
                          term: student.term,
                          year: student.createdAt?.substring(0, 10),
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
            <td colSpan="9" className="text-center">
              No students found.
            </td>
          </tr>
        )}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}
