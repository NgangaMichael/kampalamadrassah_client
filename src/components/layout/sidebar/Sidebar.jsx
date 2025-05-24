// src/components/layout/Sidebar/Sidebar.jsx
import { useState } from 'react';
import './Sidebar.css';

// Menu item data - would come from a configuration or state management in a real app
const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'students', label: 'Students', icon: '👨‍🎓' },
  { id: 'parents', label: 'Parents', icon: '👨‍👩‍👧‍👦' },
  { id: 'teachers', label: 'Teachers', icon: '👩‍🏫' },
  { id: 'classes', label: 'Classes', icon: '🏫' },
  { id: 'attendance', label: 'Attendance', icon: '📋' },
  { id: 'grades', label: 'Grades', icon: '🎯' },
  { id: 'schedule', label: 'Schedule', icon: '📅' },
  { id: 'settings', label: 'Settings', icon: '⚙️' }
];

function Sidebar({ onMenuSelect }) {
  const [activeItem, setActiveItem] = useState('dashboard');
  
  const handleMenuClick = (itemId) => {
    setActiveItem(itemId);
    onMenuSelect(itemId);
  };
  
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h4 className="school-logo">Madrassah</h4>
      </div>
      
      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li 
              key={item.id}
              className={`menu-item ${activeItem === item.id ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">👤</div>
          <div className="user-name">Admin User</div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;