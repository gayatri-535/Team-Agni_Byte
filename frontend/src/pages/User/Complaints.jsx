import { useEffect, useState } from "react";
import { useComplaints } from "../../hooks/useComplaints";

function Complaints() {
  const { myComplaints, loadMyComplaints, loading, error, submitComplaint } = useComplaints();
  const [form, setForm] = useState({ title: "", description: "", location: "" });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadMyComplaints();
  }, [loadMyComplaints]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("location", form.location);
    formData.append("image", image);

    try {
      const complaint = await submitComplaint(formData);
      setMessage(`Submitted: ${complaint.category} / ${complaint.priority}`);
      setForm({ title: "", description: "", location: "" });
      setImage(null);
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || "Failed to submit complaint");
    }
  };

  return (
    <div className="page-grid">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Student reports</p>
          <h2>Submit and track complaints</h2>
        </div>
      </section>

      <div className="content-grid wide-left">
        <form onSubmit={handleSubmit} className="panel form-panel">
          <div>
            <p className="eyebrow">New issue</p>
            <h3>Complaint details</h3>
          </div>
          <label>
            <span>Title</span>
            <input placeholder="Water leakage near library" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </label>
          <label>
            <span>Description</span>
            <textarea placeholder="Add clear details so the team can act quickly" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
          </label>
          <label>
            <span>Location</span>
            <input placeholder="Building, floor, nearby landmark" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} required />
          </label>
          <label>
            <span>Photo evidence</span>
            <input type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] || null)} required />
          </label>
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit complaint"}
          </button>
          {message && <div className="success-banner">{message}</div>}
          {error && <div className="error-banner">{error}</div>}
        </form>

        <section className="panel">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">History</p>
              <h3>My complaints</h3>
            </div>
            {loading && <span className="status-pill">Loading</span>}
          </div>

          <div className="complaint-list">
            {myComplaints.length === 0 && !loading ? (
              <div className="empty-state">No complaints submitted yet.</div>
            ) : (
              myComplaints.map((complaint) => (
                <article key={complaint._id} className="complaint-card">
                  <div>
                    <h4>{complaint.title}</h4>
                    <p>{complaint.description}</p>
                  </div>
                  <div className="complaint-meta">
                    <span>{complaint.category || "uncategorized"}</span>
                    <span>{complaint.priority || "normal"}</span>
                    <span>{complaint.status || "pending"}</span>
                  </div>
                  <small>{complaint.location}</small>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Complaints;
