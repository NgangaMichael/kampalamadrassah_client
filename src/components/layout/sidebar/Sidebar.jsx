// src/components/layout/Sidebar/Sidebar.jsx
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import './Sidebar.css';
import Cookies from 'js-cookie'; // ← Import js-cookie

// Menu item data
const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-bar' },
  { id: 'students', label: 'Students', icon: 'fas fa-user-graduate' },
  { id: 'parents', label: 'Parents', icon: 'fas fa-users' },
  { id: 'teachers', label: 'Teachers', icon: 'fas fa-chalkboard-teacher' },
  { id: 'subjects', label: 'Subjects', icon: 'fas fa-book' },
  { id: 'timetable', label: 'Timetable', icon: 'fas fa-calendar-alt' },
  { id: 'fees', label: 'Fees', icon: 'fas fa-money-bill-wave' },
  { id: 'grade', label: 'Grade', icon: 'fas fa-clipboard-list' },
  { id: 'clas', label: 'Class', icon: 'fas fa-school' },
  { id: 'scores', label: 'Scores', icon: 'fas fa-poll' },
  { id: 'madrasah', label: 'Madrasahs', icon: 'fa-solid fa-mosque' },
];

function Sidebar() {

  const { user } = useAuth();
  const username = user?.username;

  const location = useLocation();
  console.log(username)

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <img src="/logo4.png" className='img-fluid logo' alt="logo" />
      </div> 

      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => {
            const path = `/${item.id}`;
            const isActive = location.pathname === path;
            return (
              <li key={item.id} className={`menu-item ${isActive ? 'active' : ''}`}>
                <Link to={path} className="menu-link">
                  <i className={`menu-icon ${item.icon}`}></i>
                  <span className="menu-label">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-name"><i className="fa-solid fa-user-tie fa-2x"></i> <span className='mx-2 fw-bold'>{username}</span></div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
