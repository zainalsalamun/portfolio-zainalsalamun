import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import PageIntro from "../PageIntro";
import pdf from "../../Assets/zainal_salamun_cv.pdf";
import { FiDownload, FiChevronLeft, FiChevronRight } from "react-icons/fi";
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
    <Container fluid className="resume-section">
      <PageIntro page="resume" />
      <div className="cv-reader">
        <div className="cv-toolbar">
          <Button href={pdf} download="Zainal_Salamun_CV.pdf">
            <FiDownload /> {t("resume.download")}
          </Button>
          {numPages > 1 && (
            <div className="cv-pages">
              <button aria-label={t("resume.previous")} disabled={pageNumber === 1}
                onClick={() => setPageNumber(pageNumber - 1)}><FiChevronLeft /></button>
              <span aria-live="polite">{t("resume.page")} {pageNumber} / {numPages}</span>
              <button aria-label={t("resume.next")} disabled={pageNumber === numPages}
                onClick={() => setPageNumber(pageNumber + 1)}><FiChevronRight /></button>
            </div>
          )}
        </div>
        <Document file={pdf} onLoadSuccess={({ numPages }) => setNumPages(numPages)} className="resume">
          <Page pageNumber={pageNumber} width={Math.min(width - 40, 900)} />
        </Document>
      </div>
    </Container>
  );
}
export default ResumeNew;
