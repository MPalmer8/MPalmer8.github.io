import React from 'react';
import { useParams } from "react-router-dom";
import { experienceList } from "../helpers/ExperienceList";
import "../styles/ExperienceDisplay.css"

function ExperienceDisplay() {
    const { id } = useParams();
    const experience = experienceList[id];
  return (
    <div className="experience">
        <article className="experience-card">
          <h1>{experience.name}</h1>
          <img src={experience.image} alt={`${experience.name} logo`} />
          <div className="experience-time">
            <p>{experience.time}</p>
          </div>
          <section className="experience-role">
            <h2>Role</h2>
            <p>{experience.role}</p>
          </section>
          <section className="responsibilities">
            <h2>Description</h2>
            {responsibilitiesSection(experience.responsibilities)}
          </section>
        </article>
    </div>
  );
}

function responsibilitiesSection(elements) {
    return(
        <ul>
            {elements.map(item => {
            return <li key={item}>{item}</li>;
            })}
        </ul>
    )
}

export default ExperienceDisplay