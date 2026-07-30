import useAuthStore from "../../store/authStore";


function DashboardUser() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="page-grid">
      <section className="hero-band">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h2>{user?.fullname || user?.name || "Student"}</h2>
          <p>Track campus issues, submit photo evidence, and follow every update from one place.</p>
        </div>
        <a className="primary-button" href="/user/complaints">New complaint</a>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Open</span>
          <strong>03</strong>
          <small>awaiting action</small>
        </article>
        <article className="stat-card">
          <span>In progress</span>
          <strong>02</strong>
          <small>being reviewed</small>
        </article>
        <article className="stat-card">
          <span>Resolved</span>
          <strong>08</strong>
          <small>completed reports</small>
        </article>
      </section>

      <div className="content-grid">
        <section className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Profile</p>
              <h3>Student details</h3>
            </div>
          </div>
          <div className="detail-list">
            <div>
              <span>Name</span>
              <strong>{user?.fullname || user?.name || "Not available"}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{user?.email || "Not available"}</strong>
            </div>
            <div>
              <span>Role</span>
              <strong>{user?.role || "student"}</strong>
            </div>
          </div>
        </section>

        <section className="panel accent-panel">
          <p className="eyebrow">Next step</p>
          <h3>Report issues with location and images.</h3>
          <p>Cleaner details help staff route the complaint faster and keep you updated.</p>
        </section>
      </div>
    </div>
  );
}

export default DashboardUser;
