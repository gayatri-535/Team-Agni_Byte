function Settings() {
  return (
    <div className="page-grid">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Preferences</p>
          <h2>Settings</h2>
        </div>
      </section>

      <section className="panel settings-panel">
        <label className="toggle-row">
          <span>
            <strong>Email updates</strong>
            <small>Receive complaint status changes by email.</small>
          </span>
          <input type="checkbox" defaultChecked />
        </label>
        <label className="toggle-row">
          <span>
            <strong>Live notifications</strong>
            <small>Show real-time updates in the dashboard.</small>
          </span>
          <input type="checkbox" defaultChecked />
        </label>
      </section>
    </div>
  );
}

export default Settings;
