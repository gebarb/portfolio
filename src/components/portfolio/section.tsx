import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./projectCard";
import Project from "../../models/project";
import Section from "../../models/section";
import TitleBox from "../titleBox";
import ScrollRow from "../scrollRow";

export const ProjectSet: React.FC<Section> = (props) => {
  return (
    <Container className="section-wrapper">
      <Row id={props.id} className="text-center">
        <TitleBox
          headline={props.headline === "Portfolio" ? props.headline : ""}
          subhead={props.subhead}
        />
      </Row>
      <ScrollRow>
        {props.projects.map((project: Project) => {
          return (
            <Col xl={4} md={6} className="mb-4" key={project.id}>
              <ProjectCard {...project} />
            </Col>
          );
        })}
      </ScrollRow>
    </Container>
  );
};

export default ProjectSet;
