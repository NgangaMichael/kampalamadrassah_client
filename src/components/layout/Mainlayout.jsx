// src/components/layout/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './sidebar/Sidebar';
import axios from 'axios';
import './MainLayout.css';

function MainLayout() {

  const { user } = useAuth();
  const username = user?.username;

  // const handleLogout = () => {
  //   localStorage.removeItem('auth');
  //   navigate('/');
  // };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_APP_SERVER_API}/auth/logout`,
        {}, // no payload needed
        { withCredentials: true } // ensures cookies are sent
      );

      // Remove any local storage flags
      localStorage.removeItem('auth');
      localStorage.clear();

      // Redirect to homepage
      window.location.href = '/';

    } catch (err) {
      console.error('Logout error:', err.response?.data || err.message);
    }
  };


  return (
    <div className="layout-container">
      <Sidebar />
      <div className='main-content container'>
        <div className='row'>
          <div className='col-12'>
            <i className="fa-solid fa-right-from-bracket float-end mx-3" style={{ color: 'red' }} onClick={handleLogout}></i>
            <i className="fa-solid fa-bell float-end"></i>
            <i className="fa-solid fa-circle-user float-end mx-3"></i>
            <i className="fa-solid fa-house-user float-end"></i>
            <h5 className='usernametop'>{username}</h5>
          </div>
        </div>
        <hr />
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
