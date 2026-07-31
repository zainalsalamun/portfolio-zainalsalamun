import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";
import { useLanguage } from "../../context/LanguageContext";

function Github() {
  const { t } = useLanguage();

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        {t("about.code")}
      </h1>
      <a
        href="https://github.com/zainalsalamun"
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: "none" }}
      >
        <GitHubCalendar
          username="zainalsalamun"
          blockSize={15}
          blockMargin={5}
          color="#5564f5"
          fontSize={16}
        />
        <p style={{ textAlign: "center", fontSize: "1.2em" }}>
          {t("about.github")} <i className="fa fa-arrow-right" />
        </p>
      </a>
    </Row>
  );
}

export default Github;
