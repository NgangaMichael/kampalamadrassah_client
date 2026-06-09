// src/components/layout/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import { useState, useEffect } from "react";
import { useAuth } from '../../context/AuthContext';
import { communicationService } from "../../services/api";
import Sidebar from './sidebar/Sidebar';
import axios from 'axios';
import './MainLayout.css';

function MainLayout() {
  const { user } = useAuth();
  const username = user?.username;
  const [comms, setComms] = useState([]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_APP_SERVER_API}/auth/logout`,
        {},
        { withCredentials: true }
      );
      localStorage.removeItem('auth');
      // localStorage.clear();
      window.location.href = '/';
    } catch (err) {
      console.error('Logout error:', err.response?.data || err.message);
    }
  };

  // Fetch communications
  useEffect(() => {
    const fetchCommunications = async () => {
      try {
        const data = await communicationService.getAllComms();
        setComms(data);
      } catch (err) {
        console.error("Error fetching communications:", err);
      } finally {
        console.log('Error on mainlayout');
      }
    };
    fetchCommunications();
  }, []);

  // ✅ Check if any comm has status 0
  const hasUnread = comms.some(c => c.status === 0);

  return (
    <div className="layout-container">
      <Sidebar />
      <div className='main-content container'>
        <div className='row'>
          <div className='col-12'>
            <i
              className="fa-solid fa-right-from-bracket float-end mx-3"
              style={{ color: 'red', cursor: 'pointer' }}
              onClick={handleLogout}
            ></i>

            {/* 🔔 Bell with red dot if unread */}
            {/* <div className="notification-icon float-end">
              <i className="fa-solid fa-bell"></i>
              {hasUnread && <span className="notification-dot"></span>}
            </div> */}

            {/* <i className="fa-solid fa-circle-user float-end mx-3"></i>
            <i className="fa-solid fa-house-user float-end"></i> */}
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
