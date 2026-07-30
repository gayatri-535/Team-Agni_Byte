import { useAuth } from "../../hooks/useAuth";
import useAuthStore from "../../store/authStore";
import NotificationBell from "../notifications/NotificationBell";

function Navbar() {
  const { handleLogout, loading, error } = useAuth();
  const user = useAuthStore((state) => state.user);

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Green CSJMU</p>
        <h1>{user?.role === "admin" ? "Admin Workspace" : "Student Portal"}</h1>
      </div>

      <div className="topbar-actions">
        {error && <span className="inline-error">{error}</span>}
        <NotificationBell />
        <button className="ghost-button" onClick={handleLogout} disabled={loading}>
          {loading ? "Logging out..." : "Logout"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
