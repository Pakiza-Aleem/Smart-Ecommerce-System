import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { clearNotification } from '../store/slices/notificationSlice';

export default function NotificationToast() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const notification = useSelector((state) => state.notification);

  useEffect(() => {
    if (!notification.message) return undefined;
    const timer = window.setTimeout(
      () => dispatch(clearNotification(notification.id)),
      4000
    );
    return () => window.clearTimeout(timer);
  }, [dispatch, notification.id, notification.message]);

  if (!notification.message) return null;

  return (
    <div
      className={`app-toast app-toast--${notification.type}`}
      role={notification.type === 'error' ? 'alert' : 'status'}
      aria-live={notification.type === 'error' ? 'assertive' : 'polite'}
    >
      <span>{notification.message}</span>
      {notification.actionLabel && notification.actionTo && (
        <button
          type="button"
          className="app-toast-action"
          onClick={() => {
            dispatch(clearNotification(notification.id));
            navigate(notification.actionTo, { state: notification.actionState });
          }}
        >
          {notification.actionLabel}
        </button>
      )}
      <button
        type="button"
        className="app-toast-close"
        aria-label="Dismiss notification"
        onClick={() => dispatch(clearNotification(notification.id))}
      >
        <X size={16} />
      </button>
    </div>
  );
}
