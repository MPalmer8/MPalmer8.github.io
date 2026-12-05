import React from 'react';
import { Link } from "react-router-dom";

function EducationItem({image, name, time, course, grade, id}) {
  return (
    <Link
      className="educationItem"
      to={`/education/${id}`}
      aria-label={`Open ${name} education`}
      onClick={() => window.scrollTo(0, 0)}
    >
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="bgImage"
        aria-hidden="true"
      />
      <h2>{name}</h2>
      <p className="educationItemTime">{time}</p>
      <p className="educationItemCourse">{course}</p>
      <p className="educationItemGrade">{grade}</p>
    </Link>
  );
}

export default EducationItem