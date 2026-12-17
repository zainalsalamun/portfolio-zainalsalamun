import React from "react";
import { Container } from "react-bootstrap";
import PageIntro from "../PageIntro";
import Github from "../About/Github";
import { FeaturedGithubProjects } from "../About/GithubHighlights";

function GithubPage() {


  return (
    <Container fluid className="github-section">
      <PageIntro page="github" />
      <Container>


        <FeaturedGithubProjects />
        <Github />
      </Container>
    </Container>
  );
}

export default GithubPage;
