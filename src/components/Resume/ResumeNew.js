import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import PageIntro from "../PageIntro";
import pdf from "../../Assets/zainal_salamun_cv.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useLanguage } from "../../context/LanguageContext";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;


function ResumeNew() {
  const { t } = useLanguage();
  const [width, setWidth] = useState(window.innerWidth);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div>
      <Container fluid className="resume-section">
        <PageIntro page="resume" />
        <Row style={{ justifyContent: "center", position: "relative" }}>
          <Button
            variant="primary"
            href={pdf}
            download="Zainal_Salamun_CV.pdf"
            style={{ maxWidth: "250px" }}
          >
            <AiOutlineDownload />
            &nbsp;{t("resume.download")}
          </Button>
        </Row>

        <Row className="resume">
          <Document file={pdf} onLoadSuccess={({ numPages }) => setNumPages(numPages)} className="d-flex justify-content-center">
            <Page pageNumber={pageNumber} width={Math.min(width - 40, 900)} />
          </Document>
        </Row>

        <Row style={{ justifyContent: "center", position: "relative" }}>
          {numPages > 1 && (
            <div className="d-flex justify-content-center align-items-center">
              <Button
                variant="primary"
                onClick={() => setPageNumber(pageNumber - 1)}
                disabled={pageNumber === 1}
              >
                {t("resume.previous")}
              </Button>
              <div className="mx-2">
                {t("resume.page")} {pageNumber} {t("resume.of")} {numPages}
              </div>
              <Button
                variant="primary"
                onClick={() => setPageNumber(pageNumber + 1)}
                disabled={pageNumber === numPages}
              >
                {t("resume.next")}
              </Button>
              <div className="mx-3"></div>
              <Button
                variant="primary"
                href={pdf}
                download="Zainal_Salamun_CV.pdf"
                style={{ maxWidth: "250px" }}
              >
                <AiOutlineDownload />
                &nbsp;{t("resume.download")}
              </Button>
            </div>
          )}
        </Row>
      </Container>
    </div>
  );
}
export default ResumeNew;
