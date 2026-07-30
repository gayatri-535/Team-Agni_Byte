import useAuthStore from "../../store/authStore";


function DashboardAdmin() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="page-grid">
      <section className="hero-band">
        <div>
          <p className="eyebrow">Operations</p>
          <h2>Complaint command center</h2>
          <p>Review incoming reports, prioritize work, and keep students informed.</p>
        </div>
        <a className="primary-button" href="/admin/complaints">View queue</a>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Pending</span>
          <strong>12</strong>
          <small>need triage</small>
        </article>
        <article className="stat-card">
          <span>Assigned</span>
          <strong>07</strong>
          <small>active today</small>
        </article>
        <article className="stat-card">
          <span>Resolved</span>
          <strong>34</strong>
          <small>this month</small>
        </article>
      </section>

      <div className="content-grid">
        <section className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Admin profile</p>
              <h3>Workspace details</h3>
            </div>
          </div>
          <div className="detail-list">
            <div>
              <span>Name</span>
              <strong>{user?.fullname || user?.name || "Admin"}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{user?.email || "Not available"}</strong>
            </div>
            <div>
              <span>Department</span>
              <strong>{user?.department || "Campus operations"}</strong>
            </div>
          </div>
        </section>

        <section className="panel accent-panel">
          <p className="eyebrow">Focus</p>
          <h3>Prioritize high-impact campus issues first.</h3>
          <p>Use status updates to keep every reporter in the loop.</p>
        </section>
      </div>
    </div>
  );
}

export default DashboardAdmin;
