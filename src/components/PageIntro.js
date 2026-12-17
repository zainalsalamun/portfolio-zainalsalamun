import React, { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { FiArrowDown } from "react-icons/fi";
import Machine from "./Home/Machine";
import "./pages.css";

export default function PageIntro({ page }) {
  const area = useRef(null);
  const { language, t } = useLanguage();
  const id = language === "id";
  const [number, symbol, description] = {
    about: ["01", "ZS", id ? "Saya Zainal, developer fullstack dan mobile sekaligus kreator konten di Jakarta." : "I’m Zainal, a full-stack and mobile developer and content creator based in Jakarta."],
    projects: ["02", "3D", id ? "Aplikasi rumah sakit, sistem pembayaran, dan eksperimen web 3D yang bisa kamu coba." : "Hospital booking apps, payment systems and interactive 3D websites you can try."],
    certifications: ["03", "OK", t("certifications.subtitle")],
    github: ["04", "</>", t("github.subtitle")],
    resume: ["05", "CV", id ? "Baca atau unduh CV saya untuk melihat pengalaman kerja, keahlian dan proyek pilihan." : "Read or download my CV for work experience, technical skills and selected projects."]
  }[page];
  return <header className="page-intro" ref={area}>
    <div className="container">
      <div className="page-copy">
        <div className="tag"><i/> Zainal Salamun / {number}</div>
        <h1>{t("nav." + page)}<span>.</span></h1>
        <p>{description}</p>
        {page === "projects" && <nav>
          <a href="#bvk">{id ? "Rumah sakit" : "Hospital apps"} <FiArrowDown aria-hidden="true"/></a>
          <a href="#studio">3D Studio <FiArrowDown aria-hidden="true"/></a>
          <a href="#creator">{id ? "Kreator" : "Creator"} <FiArrowDown aria-hidden="true"/></a>
          <a href="#apps">Mobile & Web <FiArrowDown aria-hidden="true"/></a>
        </nav>}
      </div>
      <Machine area={area} symbol={symbol}/>
    </div>
  </header>;
}
