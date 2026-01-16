import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  const user = localStorage.getItem('user');
  
  // If no user found in local storage, redirect to Login
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;