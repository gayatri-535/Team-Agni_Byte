import { NavLink } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

function Sidebar() {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === 'admin';
  const links = [
    { to: isAdmin ? "/admin/dashboard" : "/user/dashboard", label: "Dashboard", icon: "D" },
    { to: isAdmin ? "/admin/complaints" : "/user/complaints", label: "Complaints", icon: "C" },
    { to: "/members", label: "Members", icon: "M" },
    { to: "/settings", label: "Settings", icon: "S" },
  ];

  return (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-mark">G</div>
        <div>
          <strong>Green Desk</strong>
          <span>{isAdmin ? "Admin" : "Student"}</span>
        </div>
      </div>

      <nav className="side-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
          >
            <span className="nav-icon" aria-hidden="true">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="user-panel">
        <span>Signed in as</span>
        <strong>{user?.fullname || user?.name || "Campus user"}</strong>
        <small>{user?.email}</small>
      </div>
    </aside>
  );
}

export default Sidebar;
