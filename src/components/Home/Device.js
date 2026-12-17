import React, { useRef } from "react";
import { FiMove } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import "./device.css";

import { hospitalApps } from "../Projects/hospitalApps";

export default function Device({ project }) {
  const id = useLanguage().language === "id";
  const laptop = project === "myringnet" || project === "nala";
  const angle = useRef(0);
  const start = useRef(0);
  if (project === "logo") return <img className="story-logo" src="/zs-navbar.png" alt="Zainal Salamun"/>;
  const screen = project === "nala" ? "/nala/sneakers.webp"
    : project === "bvk" ? hospitalApps[0].screenshot : "/screens/" + project + ".webp";
  function turn(el, delta) {
    angle.current += delta;
    el.style.setProperty("--yaw", angle.current + "deg");
  }
  return <figure className="device-stage" key={project}>
    <div className="spin-area" tabIndex={0} role="group"
      aria-label={id ? "Putar perangkat dengan panah kiri atau kanan" : "Rotate device with left or right arrow"}
      onPointerDown={e => {
        start.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        turn(e.currentTarget, (e.clientX - start.current) * .65);
        start.current = e.clientX;
      }}
      onKeyDown={e => {
        if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        turn(e.currentTarget, e.key === "ArrowRight" ? 15 : -15);
      }}>
      <div className={laptop ? "hardware laptop" : "hardware phone"}>
        {Array.from({length: 12}, (_,i) => <i key={i} style={{transform:"translateZ(-" + (i+1) + "px)"}}/>)}
        <div className="device-back">{!laptop && <i/>}{"<ZS>_"}</div>
        <div className="device-glass">
          <img src={screen} alt={project === "bvk" ? hospitalApps[0].name : project} draggable={false}/>
        </div>
        {laptop && <div className="keyboard"><i/></div>}
      </div>
    </div>
    <figcaption><FiMove/> {id ? "Geser untuk memutar" : "Drag to rotate"}
      {project === "myringnet" && (id ? " · Data disamarkan" : " · Data hidden")}</figcaption>
  </figure>;
}
