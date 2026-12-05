import React from 'react';
import { Link } from "react-router-dom";

function ExperienceItem({image, name, time, role, id}) {
  return (
    <Link
      className="experienceItem"
      to={`/experience/${id}`}
      aria-label={`Open ${name} experience`}
      onClick={() => window.scrollTo(0, 0)}
    >
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="bgImage"
        aria-hidden="true"
      />
      <h2>{name}</h2>
      <p className="experienceItemTime">{time}</p>
      <p className="experienceItemRole">{role}</p>
    </Link>
  );
}

export default ExperienceItem