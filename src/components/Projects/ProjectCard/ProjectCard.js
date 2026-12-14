import React from "react";
import {
  Card,
  CardLeft,
  CardRight,
  TechCardContainer,
  TechCard,
  BtnGroup,
  SectionSubtitle,
  FeaturedBadge,
  CardHeader,
} from "./ProjectCardElements";
import ScrollAnimation from "react-animate-on-scroll";
import { ProjectList } from "../../../data/ProjectData";

function ProjectCard({ projects = ProjectList, title, highlight = false }) {
  return (
    <>
      {title && <SectionSubtitle>{title}</SectionSubtitle>}
      {projects.map((project, index) => {
        const hasDemo = (project.demo_url || "").length > 0;
        const hasGithub = (project.github_url || "").length > 0;
        const demoHref = hasDemo
          ? project.demo_url
          : hasGithub
            ? project.github_url
            : undefined;
        const demoLabel = hasDemo
          ? "Demo ➜"
          : hasGithub
            ? "View code"
            : null;

        return (
          <ScrollAnimation
            animateIn={highlight ? "fadeInUp" : "fadeInLeft"}
            key={`${project.title}-${index}`}
          >
            <Card highlight={highlight || project.featured}>
              <CardLeft>
                <img src={project.img} alt={project.title} loading="lazy" />
              </CardLeft>
              <CardRight>
                <CardHeader>
                  <h4>{project.title}</h4>
                  {(highlight || project.featured) && (
                    <FeaturedBadge>Featured</FeaturedBadge>
                  )}
                </CardHeader>
                <p>{project.description}</p>
                <TechCardContainer>
                  {project.tech_stack.map((tech, techIndex) => (
                    <TechCard key={techIndex}>{tech}</TechCard>
                  ))}
                </TechCardContainer>
                <BtnGroup>
                  {hasGithub && (
                    <a
                      className="btn SecondaryBtn btn-shadow"
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Github
                    </a>
                  )}
                  {demoHref && demoLabel && (
                    <a
                      className="btn PrimaryBtn btn-shadow"
                      href={demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {demoLabel}
                    </a>
                  )}
                </BtnGroup>
              </CardRight>
            </Card>
          </ScrollAnimation>
        );
      })}
    </>
  );
}

export default ProjectCard;
