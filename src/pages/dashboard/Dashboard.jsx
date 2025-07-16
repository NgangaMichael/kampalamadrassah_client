// src/pages/Dashboard/Dashboard.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';
import { studentService, parentService, subjectService, teacherService, schoolfeeService, timetableService, clasService, gradeService,  } from '../../services/api';

function Dashboard() {

  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [parents, setParents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [fees, setFees] = useState([]);
  const [classes, setClasses] = useState([]);  
  const [grades, setGrades] = useState([]);  
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data1 = await studentService.getAllStudents();
        const data2 = await parentService.getAllParents();
        const data3 = await subjectService.getAllSubjects();
        const data4 = await teacherService.getAllTeachers();
        const data5 = await schoolfeeService.getAllSchoolfees();
        const data6 = await clasService.getAllClases();
        const data7 = await gradeService.getAllGrades();

        console.log('fees **************************',data5)

        setStudents(data1);
        setParents(data2);
        setSubjects(data3);
        setTeachers(data4);
        setFees(data5);
        setClasses(data6);
        setGrades(data7);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
    <div className="dashboard-wrapper">
        <div className='row'>
          <div className='col-12'>
            <h6 className='text-muted'>Navigate the future of Education</h6>
          </div>
          <div className='col-md-4'>
            <Link to='/students'>
              <div className="card card1">
                <div className="card-body">
                  <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Students</h6>
                  <div className=''>
                    <i className="fa-solid fa-graduation-cap float-end fa-2x"></i>
                    <h2 className="card-title">{students.length}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className='col-md-4'>
            <Link to='/teachers'>
              <div className="card card2">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Teachers</h6>
                  <div className=''>
                    <i className="fa-solid fa-person-chalkboard float-end fa-2x"></i>
                    <h2 className="card-title">{teachers.length}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className='col-md-4'>
            <Link to='/clas'>
              <div className="card card3">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Classes</h6>
                  <div className=''>
                    <i className="fa-solid fa-door-open float-end fa-2x"></i>
                    <h2 className="card-title">{classes.length}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* *********************************************  */}

        <div className='row mt-4'>
          <div className='col-md-6'>
            <Link to='/parents'>
              <div className="card card2">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Parents</h6>
                  <div className=''>
                    <i className="fa-solid fa-hands-holding-child float-end fa-2x"></i>
                    <h2 className="card-title">{parents.length}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className='col-md-3'>
            <Link to='/subjects'>
              <div className="card card2">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Subjects</h6>
                  <div className=''>
                    <i className="fa-solid fa-chalkboard-user float-end fa-2x"></i>
                    <h2 className="card-title">{subjects.length}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className='col-md-3'>
            <Link to='/fees'>
              <div className="card card2">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> School Fee</h6>
                  <div className=''>
                    <i className="fa-solid fa-money-bills float-end fa-2x"></i>
                    <h2 className="card-title">{}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* ***************************************************  */}
        <div className='row mt-4'>
          <div className='col-md-6'>
            <Link to='/scores'>
              <div className="card card2">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Top Performers</h6>
                  <div className=''>
                    <i className="fa-solid fa-users-between-lines float-end fa-2x"></i>
                    <h2 className="card-title">{}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className='col-md-6'>
            <Link to='/clas'>
              <div className="card card3">
                <div className="card-body">
                  <h6 className="card-title cardt"><span><i class="fa-solid fa-circle-dot"></i></span> Top Classes</h6>
                  <div className=''>
                    <i className="fa-brands fa-google-scholar float-end fa-2x"></i>
                    <h2 className="card-title">{}</h2>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
    </div>

    <div className='text-center'>
      <footer className='footer' style={{ fontSize: '0.7rem' }}>
        <p className='mt-5'>madrassah.org Copyright &copy; {currentYear} All rights reserved</p>
        <p style={{ marginTop: '-1rem' }}>
            Powered by <a href="https://www.aptech.co.ke" className='fw-bold' target="_blank" rel="noopener noreferrer">AP Tech Kenya</a>
        </p>
      </footer>
    </div>
    </>
  );
}

export default Dashboard;