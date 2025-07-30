// src/components/layout/Sidebar/Sidebar.jsx

import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import './Sidebar.css';
import { menuItems } from './sidebarConfig';

function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  const username = user?.username || 'Guest';
  const designation = user?.designation || '';

  // Filter menu items by the user's role
  const filteredMenuItems = menuItems.filter(item => item.roles.includes(designation));

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <img src="/logo4.png" className="img-fluid logo" alt="logo" />
      </div>

      <nav className="sidebar-nav">
        <ul className="menu-list">
          {filteredMenuItems.map((item) => {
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
          <div className="user-name">
            <i className="fa-solid fa-user-tie fa-2x"></i>
            <span className="mx-2 fw-bold">{username}: {designation}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
