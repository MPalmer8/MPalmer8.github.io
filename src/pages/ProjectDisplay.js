import React from 'react';
import { useParams } from "react-router-dom";
import { projectList } from "../helpers/ProjectList";
import GitHubIcon from "@material-ui/icons/GitHub";
import LanguageIcon from '@material-ui/icons/Language';
import Link from "@material-ui/core/Link"
import { motion } from "framer-motion";
import "../styles/ProjectDisplay.css"

function ProjectDisplay() {
    const { id } = useParams();
    const project = projectList[id];
  return (
    <div className="project">
      <motion.article
        className="project-card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <h1>{project.name}</h1>
        <div className="team">
          <p>{project.team}</p>
        </div>
        <img src={project.image} alt={`${project.name} project preview`}/>
        {iconDisplay(project)}
        <section className="developed-using">
          <h2>Developed Using</h2>
          <ul className="skill-tags">
            {project.skills.split(",").map(skill => (
              <li key={skill}>{skill.trim()}</li>
            ))}
          </ul>
        </section>
        <section className="description">
          <h2>Description</h2>
          {descriptionSection(project.description)}
        </section>
      </motion.article>
    </div>
  );
}

function iconDisplay(index){
  if(index.site !== "" && index.repo !== ""){
    return(
      <div className="icondisplay">
        <Link href={index.repo} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub"><GitHubIcon /></Link>
        <Link href={index.site} target="_blank" rel="noopener noreferrer" aria-label="Visit live project"><LanguageIcon /></Link>
      </div>
    );
  }
  else if (index.site !== ""){
    return(
      <div className="icondisplay">
        <Link href={index.site} target="_blank" rel="noopener noreferrer" aria-label="Visit live project"><LanguageIcon /></Link>
      </div>
    );
  }
  else if (index.repo !== ""){
    return(
      <div className="icondisplay">
        <Link href={index.repo} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub"><GitHubIcon /></Link>
      </div>
    );
  }
  else{
    return <></>;
  }
};

function descriptionSection(elements) {
  return(
      <ul>
          {elements.map(item => {
          return <li key={item}>{item}</li>;
          })}
      </ul>
  )
}

export default ProjectDisplay
