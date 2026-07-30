import { useEffect, useState } from "react";
import { fetchNotificationsRequest } from "../../services/notificationService";
import { getSocket } from "../../sockets/socketClient";
import useAuthStore from "../../store/authStore";

function NotificationBell() {
  const user = useAuthStore((state) => state.user);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user?._id && !user?.id) {
      return undefined;
    }

    const socket = getSocket();
    const userId = user._id || user.id;

    socket.connect();
    socket.emit("join", userId);

    const handleNewComplaint = (payload) => {
      setNotifications((current) => [
        {
          _id: `${Date.now()}`,
          message: `New complaint: ${payload.title}`,
          complaintId: payload.complaintId,
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        ...current,
      ]);
    };

    socket.on("newComplaint", handleNewComplaint);

    return () => {
      socket.off("newComplaint", handleNewComplaint);
    };
  }, [user]);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const response = await fetchNotificationsRequest();
        setNotifications(response.data.data || []);
      } catch (error) {
        setNotifications([]);
      }
    };

    if (user) {
      loadNotifications();
    }
  }, [user]);

  const unreadCount = notifications.filter((notification) => !notification.isRead).length;

  return (
    <div className="notification-menu">
      <button className="icon-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Notifications">
        N
        {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
      </button>
      {open && (
        <div className="notification-panel">
          {notifications.length === 0 ? (
            <div className="empty-compact">No notifications</div>
          ) : (
            notifications.map((notification) => (
              <div key={notification._id} className="notification-item">
                <div>{notification.message}</div>
                <small>{new Date(notification.createdAt).toLocaleString()}</small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
