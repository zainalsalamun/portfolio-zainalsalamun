import React from "react";
import { Container } from "react-bootstrap";
import PageIntro from "../PageIntro";
import Certifications from "../About/Certifications";

function CertificationsPage() {
  return (
    <Container fluid className="certifications-page">
      <PageIntro page="certifications" />
      <Container>
        <Certifications />
      </Container>
    </Container>
  );
}

export default CertificationsPage;
