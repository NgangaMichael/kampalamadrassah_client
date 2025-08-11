import { useState, useEffect } from 'react';
import { studentService } from '../../services/api';
import { gradeService } from '../../services/api';
import { clasService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';

export default function Students() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState([]);
  const [clases, setClases] = useState([]);

  const totalStudents = students.length;

  const [filterGrade, setFilterGrade] = useState('');
  const [filterClas, setFilterClas] = useState('');
  const [filterGender, setFilterGender] = useState('');


  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [gradesData, clasesData] = await Promise.all([
          gradeService.getAllGrades(),
          clasService.getAllClases(),
        ]);

        setGrades(gradesData);
        setClases(clasesData);
      } catch (err) {
        console.error('Error fetching dropdown data:', err);
      }
    };

    fetchDropdownData();
  }, []);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await studentService.getAllStudents();
        setStudents(data);
      } catch (err) {
        toast.error('Failed to loast try again')
        console.error('Error fetching students:', err);
      } finally {
        console.log('failed to load')
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) => {
    const matchName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGrade = filterGrade ? student.grade === filterGrade : true;
    const matchClas = filterClas ? student.clas === filterClas : true;
    const matchGender = filterGender ? student.gender === filterGender : true;

    return matchName && matchGrade && matchClas && matchGender;
  });


  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Attendance List</h6>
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
          </div>
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Grade</th>
            <th>Class</th>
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
              <td>{student.grade}</td>
              <td>{student.clas}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}
