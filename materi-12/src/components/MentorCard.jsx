function MentorCard({ name, expertise, sessionLabel, bio, className = "", style }) {
  return (
    <article className={`mentor-card ${className}`.trim()} style={style}>
      <span className="mentor-badge">{sessionLabel}</span>
      <h3 className="mentor-name">{name}</h3>
      <p className="mentor-topic">{expertise}</p>
      <p className="mentor-bio">{bio}</p>
    </article>
  );
}

export default MentorCard;
