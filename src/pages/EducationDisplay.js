import React from 'react';
import { useParams } from "react-router-dom";
import { educationList } from "../helpers/EducationList";
import "../styles/EducationDisplay.css"

function EducationDisplay() {
    const { id } = useParams();
    const education = educationList[id];
  return (
    <div className="education">
        <article className="education-card">
          <h1>{education.name}</h1>
          <img src={education.image} alt={`${education.name} logo`} />
          <div className="education-time">
            <p>{education.time}</p>
          </div>
          <section className="education-course">
            <h2>Course</h2>
            <p>{education.course}</p>
          </section>
          {education.grade && (
            <section className="grades">
              <h2>Grades</h2>
              {gradesSection(education.gradeList)}
            </section>
          )}
        </article>
    </div>
  );
}

function gradesSection(elements) {
    return(
        <ul>
            {elements.map(item => {
              return <li key={item}>{item}</li>;
            })}
        </ul>
    )
}

export default EducationDisplay