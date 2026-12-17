import React from "react";
import { Container } from "react-bootstrap";
import PageIntro from "../PageIntro";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import { CurrentFocus } from "./GithubHighlights";
import ExperienceTimeline from "./ExperienceTimeline";
import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <Container fluid className="about-section">
      <PageIntro page="about" />
      <Container>
        <Aboutcard />

        <CurrentFocus />

        <ExperienceTimeline />

        <h2 className="project-heading">
          {t("about.skills")}
        </h2>

        <Techstack />

        <h2 className="project-heading">
          {t("about.tools")}
        </h2>
        
        <Toolstack />

      </Container>
    </Container>
  );
}

export default About;
