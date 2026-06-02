import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const ADMIN_EMAIL = 'kottpkamal@gmail.com';

export default function AdminRoute({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.email !== ADMIN_EMAIL) {
      navigate('/home');
    }
  }, [user, navigate]);

  if (!user || user.email !== ADMIN_EMAIL) {
    return null;
  }

  return children;
}
