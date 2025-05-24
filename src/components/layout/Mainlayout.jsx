// src/components/layout/MainLayout.jsx
import { useState } from 'react';
import Sidebar from './sidebar/Sidebar';
import './MainLayout.css';

// Import content components
import Dashboard from '../../pages/dashboard/Dashboard';
import Students from '../../pages/Students/Students';
import Teachers from '../../pages/teachers/Teachers';
import Parents from '../../pages/parents/Parent';
// import Classes from '../../pages/Classes/Classes';
// import Attendance from '../../pages/Attendance/Attendance';
// import Grades from '../../pages/Grades/Grades';
// import Schedule from '../../pages/Schedule/Schedule';
// import Settings from '../../pages/Settings/Settings';

function MainLayout() {
  const [activeView, setActiveView] = useState('dashboard');

  // Map of menu items to their corresponding components
  const contentComponents = {
    dashboard: <Dashboard />,
    students: <Students />,
    teachers: <Teachers />,
    parents: <Parents />,
    // classes: <Classes />,
    // attendance: <Attendance />,
    // grades: <Grades />,
    // schedule: <Schedule />,
    // settings: <Settings />
  };

  const handleMenuSelect = (menuId) => {
    setActiveView(menuId);
  };

  return (
    <div className="layout-container"> {/* UNCOMMENT THIS - IT'S CRUCIAL! */}
      <Sidebar onMenuSelect={handleMenuSelect} />
      <div className='main-content'>
          <div className='row'>
            <div className='col-12'> {/* Add col-12 for full width */}
              <i className="fa-solid fa-bell float-end"></i>
              <i className="fa-solid fa-circle-user float-end mx-3"></i>
              <i className="fa-solid fa-house-user float-end"></i>
              <h5 className='usernametop'>Michael King</h5>
            </div>
          </div>
          <hr />
          {contentComponents[activeView]}
      </div>
    </div>
  );
}

export default MainLayout;