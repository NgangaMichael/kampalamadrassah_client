import { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import { studentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function ParentDetail() {
  const { user } = useAuth();
  const { id } = useParams();
  const [students, setStudents] = useState([]);
  const designation = user?.designation;

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        let data = await studentService.getAllStudents();
        let filtered = data.filter((rec) => String(rec.parent) === String(id));

        setStudents(filtered);
      } catch (err) {
        console.error('Error fetching students:', err);
      } finally {
        console.log('error');
      }
    };

    fetchStudents();
  }, []);
    
  return (
    <div>
        {designation === 'Parent' ? " " : <div className="card card1">
        <div className="card-body">
            <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Student List</h6>
            <div className="d-flex gap-2 float-end">
            </div>

        </div>
        </div> }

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
        {students.length > 0 ? (
            students.map((student, index) => (
            <tr key={student.id || index}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>{student.parentData.username}</td>
                <td>{student.gradeData.gradename}</td>
                <td>{student.clasData.clas}</td>
                <td>{student.createdAt?.substring(0, 10)}</td>
                <td>
                  <Link to={`/studentdetails/${student.id}`}>
                    <i className="fa-solid fa-eye" style={{ cursor: 'pointer' }}></i>
                  </Link>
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
    </div>
  )
}
