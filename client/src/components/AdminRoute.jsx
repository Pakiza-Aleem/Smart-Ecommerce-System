// components/AdminRoute.jsx - guards /admin so only admins can see it
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, selectIsAdmin } from '../store/slices/authSlice';
import { showNotification } from '../store/slices/notificationSlice';

export default function AdminRoute({ children }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const user = useSelector(selectUser);
  const isAdmin = useSelector(selectIsAdmin);

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!isAdmin) {
    return (
      <div className="empty-state">
        <h1>Admin access required</h1>
        <p>Your account does not have permission to view this page.</p>
        <Link to="/" className="btn btn-primary" onClick={() => {
          dispatch(showNotification({ message: 'You do not have admin access.', type: 'info' }));
        }}>
          Return to shop
        </Link>
      </div>
    );
  }

  return children;
}
