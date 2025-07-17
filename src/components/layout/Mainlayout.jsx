// src/components/layout/MainLayout.jsx
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './sidebar/Sidebar';
import './MainLayout.css';

function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/');
  };

  return (
    <div className="layout-container">
      <Sidebar />
      <div className='main-content'>
        <div className='row'>
          <div className='col-12'>
            <i className="fa-solid fa-right-from-bracket float-end mx-3" style={{ color: 'red' }} onClick={handleLogout}></i>
            <i className="fa-solid fa-bell float-end"></i>
            <i className="fa-solid fa-circle-user float-end mx-3"></i>
            <i className="fa-solid fa-house-user float-end"></i>
            <h5 className='usernametop'>Where Thinkers Become Builders</h5>
          </div>
        </div>
        <hr />
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
