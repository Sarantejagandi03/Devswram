import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function PublicOnlyRoute() {
  const token = useAuthStore((state) => state.token);
  return token ? <Navigate to="/" replace /> : <Outlet />;
}
