import { useEffect } from "react";
import { useComplaints } from "../../hooks/useComplaints";

function AdminComplaints() {
  const { assignedComplaints, loadAssignedComplaints, updateStatus } = useComplaints();

  useEffect(() => {
    loadAssignedComplaints();
  }, [loadAssignedComplaints]);

  return (
    <div className="page-grid">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Admin queue</p>
          <h2>Assigned complaints</h2>
        </div>
      </section>

      <section className="panel">
        <div className="complaint-list admin-list">
          {assignedComplaints.length === 0 ? (
            <div className="empty-state">No assigned complaints right now.</div>
          ) : (
            assignedComplaints.map((complaint) => (
              <article key={complaint._id} className="complaint-card admin-card">
                <div>
                  <h4>{complaint.title}</h4>
                  <p>{complaint.description}</p>
                  <small>{complaint.location}</small>
                </div>
                <div className="complaint-meta">
                  <span>{complaint.category || "uncategorized"}</span>
                  <span>{complaint.priority || "normal"}</span>
                </div>
                <label className="status-control">
                  <span>Status</span>
                  <select value={complaint.status} onChange={(event) => updateStatus(complaint._id, event.target.value)}>
                    <option value="pending">pending</option>
                    <option value="in-progress">in-progress</option>
                    <option value="resolved">resolved</option>
                  </select>
                </label>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default AdminComplaints;
