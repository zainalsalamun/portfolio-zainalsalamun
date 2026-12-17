import React, { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { hospitalApps } from "./hospitalApps";

export default function HospitalGallery() {
  const { language } = useLanguage();
  const id = language === "id";
  const [active, setActive] = useState(0);
  const app = hospitalApps[active];

  return (
    <section className="collection hospitals" id="bvk" aria-labelledby="bvk-title">
      <div className="tag"><i />Buana Varia Komputama · 2016–2021</div>
      <h2 id="bvk-title">{id ? "8 aplikasi reservasi rumah sakit" : "8 hospital booking apps"}<span>.</span></h2>
      <div className="hospital-gallery">
        <div className="hospital-options">
          {hospitalApps.map((item, i) => (
            <button key={item.href} aria-pressed={active === i} onClick={() => setActive(i)}>
              <img src={item.screenshot} alt="" width="36" height="80" loading="lazy" />
              {item.name}
            </button>
          ))}
        </div>
        <div className="hospital-feature" aria-live="polite">
          <img key={app.href} src={app.screenshot} alt={app.name} width="400" height="896" />
          <div>
            <small>0{active + 1} / 08 · Android</small>
            <h3>{app.name}</h3>
            <p>{app.description[language]}</p>
            <a href={app.href} target="_blank" rel="noreferrer">Google Play <FiArrowUpRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
