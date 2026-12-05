import React from 'react';
import { Link } from "react-router-dom";

function ProjectItem({image, name, logos, id}) {
  return (
    <Link
      className="projectItem"
      to={`/projects/${id}`}
      aria-label={`Open ${name} project`}
      onClick={() => window.scrollTo(0, 0)}
    >
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="bgImage"
        aria-hidden="true"
      />
      <h2>{name}</h2>
      <div className="projectTechIcons" aria-hidden="true">
        {React.Children.toArray(logos)}
      </div>
    </Link>
  );
}

export default ProjectItem