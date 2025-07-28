import { useState, useEffect } from 'react';
import { studentService } from '../../services/api';
import { parentService } from '../../services/api';
import { gradeService } from '../../services/api';
import { clasService } from '../../services/api';
import StudentModal from './StudentModal';
import { useAuth } from '../../context/AuthContext';

export default function Students() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    grade: '',
    parent: '',
    clas: '',
    year: '',
    madrasahid: madrasahId
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [grades, setGrades] = useState([]);
  const [parents, setParents] = useState([]);
  const [clases, setClases] = useState([]);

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
      setError(null);
      try {
        const data = await studentService.getAllStudents();
        setStudents(data);
      } catch (err) {
        setError('Failed to fetch students');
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
  setLoading(true);
  setError(null);

  try {
    if (editingStudentId) {
      // UPDATE
      const updatedStudent = await studentService.updateStudent(editingStudentId, form);
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudentId ? updatedStudent : s))
      );
    } else {
      // CREATE
      const newStudent = await studentService.createStudent(form);
      setStudents((prev) => [...prev, newStudent]);
    }

    // Reset state
    setForm({ name: '', age: '', gender: '', grade: '', parent: '', clas: '', year: '', madrasahid: madrasahId });
    setEditingStudentId(null);
    document.getElementById('closeModalBtn')?.click();
  } catch (err) {
    setError(editingStudentId ? 'Failed to update student' : 'Failed to add student');
    console.error('Error submitting student form:', err);
  } finally {
    setLoading(false);
  }
};


  const handleDelete = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setLoading(true);
      setError(null);
      try {
        await studentService.deleteStudent(studentId);
        setStudents((prev) => prev.filter(student => student.id !== studentId));
      } catch (err) {
        setError('Failed to delete student');
        console.error('Error deleting student:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      

      <button
        type="button"
        className="btn btn-light btn-sm float-end"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        disabled={loading}
        onClick={() => {
          setForm({ name: '', age: '', gender: '', grade: '', parent: '', clas: '', year: '', madrasahid: madrasahId });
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

      <h6>Students List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Parent</th>
            <th>Grade</th>
            <th>Class</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student, index) => (
            <tr key={student.id || index}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.gender}</td>
              <td>{student.parent}</td>
              <td>{student.grade}</td>
              <td>{student.clas}</td>
              <td>{student.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                {/* <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i> */}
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
                      clas: student.clas,
                      year: student.createdAt?.substring(0, 10), // Adjust depending on DB
                    });
                    setEditingStudentId(student.id);
                  }}
                ></i>

                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(student.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
