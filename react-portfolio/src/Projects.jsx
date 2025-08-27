import React from "react";
import proj1 from "./assets/images/proj1.png";
import proj2 from "./assets/images/proj2.png";
import pic3 from "./assets/images/pic3.png";

function Projects({ openPopup }) {
  const projects = [
    {
      id: 1,
      title: "Moonlight Reverie",
      image: proj1,
      description:
        "A symbolic 3D piece exploring longing and separation through two silhouettes in opposing worlds, connected yet apart.",
      fullDescription:
        "Moonlight Reverie: A symbolic piece about longing and separation."
    },
    {
      id: 2,
      title: "The Lovers' Tree",
      image: proj2,
      description:
        "An intimate 3D scene capturing timeless connection under a blossoming tree with falling petals in moonlight.",
      fullDescription:
        "The Lovers' Tree: A poetic visual about love and nature."
    },
    {
      id: 3,
      title: "The Silent Game",
      image: pic3,
      description:
        "A contemplative 3D composition featuring a lone chessboard, symbolizing life's choices and moments of solitude.",
      fullDescription:
        "The Silent Game: Reflecting on life's choices and solitude."
    }
  ];

  return (
    <section id="projectsSection" className="projects-container">
      <h2 className="section-title">My Projects</h2>
      <div className="cards-container">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <div className="card-img-container">
              <img
                src={project.image}
                alt={project.title}
                className="card-img"
              />
            </div>
            <div className="card-content">
              <h3 className="card-title">{project.title}</h3>
              <p className="card-description">{project.description}</p>
              <button
                className="card-btn"
                onClick={() =>
                  openPopup({
                    type: "image",
                    src: project.image,
                    description: project.fullDescription
                  })
                }
              >
                Learn More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
