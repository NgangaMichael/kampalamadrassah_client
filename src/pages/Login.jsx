import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_SERVER_API}/auth/login`,
        { email, password },
        { withCredentials: true } // allow cookies to be sent/stored
      );

      // inside handleLogin() after successful login:
      if (response.data.success) {
        await new Promise(resolve => setTimeout(resolve, 100));

        // Fetch user data
        const me = await axios.get(`${import.meta.env.VITE_APP_SERVER_API}/auth/me`, { withCredentials: true });
        localStorage.setItem('auth', 'true');
        localStorage.setItem('designation', me.data.user.designation);
        const role = me.data.user.designation;

        // Redirect based on role
        if (role === 'Finance') {
          window.location.href = '/fees';
        } else if (role === 'Class Teacher') {
          window.location.href = '/timetable';
        } else if (role === 'Academic Dean') {
          window.location.href = '/timetable';
        }else if (role === 'Discipline Master') {
          window.location.href = '/timetable';
        }else if (role === 'Head Teacher') {
          window.location.href = '/dashboard';
        }else if (role === 'Deputy Head') {
          window.location.href = '/dashboard';
        }else if (role === 'Subject Teacher') {
          window.location.href = '/timetable';
        }else if (role === 'Parent') {
          window.location.href = '/students';
        }else {
          window.location.href = '/dashboard';
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  return (
    <div className="login-page container-fluid">
      <div className="card shadow-lg" style={{ width: '400px', backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
        <div className="card-body p-4">
          <h5 className="card-title text-center mb-4" style={{ color: 'purple' }}>Welcome to Madrassah</h5>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email" // 3. Use type="email" for better browser validation
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-sm">
                Login Now
              </button>
            </div>
          </form>
          <div className="text-center mt-3">
            <small className="text-muted">
              <a href="#" className="text-decoration-none">Forgot your password?</a> <br />
              <a href="#" className="text-decoration-none">Contact Admin</a>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
