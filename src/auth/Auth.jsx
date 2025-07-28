import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Auth({ children }) {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return <div>Loading...</div>;

  return isAuthenticated ? children : <Navigate to="/" />;
}
