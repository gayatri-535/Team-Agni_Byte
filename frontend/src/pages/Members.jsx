function Members() {
  return (
    <div className="page-grid">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Campus team</p>
          <h2>Members</h2>
        </div>
      </section>

      <section className="members-grid">
        {["Maintenance", "Sanitation", "Electrical", "Student Support"].map((team) => (
          <article className="member-card" key={team}>
            <div className="avatar-mark">{team.charAt(0)}</div>
            <div>
              <h3>{team}</h3>
              <p>Active response group</p>
            </div>
            <span className="status-pill">online</span>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Members;
