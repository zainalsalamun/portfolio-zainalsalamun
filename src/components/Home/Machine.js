import React, { useEffect, useRef, useState } from "react";
import { FiMove } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import Device from "./Device";
import { studio } from "./studio";

export default function Machine({ area, setChapter, symbol, project, count = 1 }) {
  const id = useLanguage().language === "id";
  const view = useRef(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const track = area.current, canvas = view.current;
    const model = studio(canvas, symbol);
    setFallback(!model);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame, yaw=0, start=0;
    function draw(){
      frame=0;
      const distance=symbol ? track.offsetHeight : track.offsetHeight-track.firstElementChild.offsetHeight;
      const p=Math.min(1,Math.max(0,-track.getBoundingClientRect().top/distance));
      const position = p * (count - 1);
      const index = Math.round(position);
      const offset = reduced.matches ? 0 : position - index;
      canvas.parentElement.style.setProperty("--sweep", offset * 78 + "deg");
      if (setChapter) setChapter(index);
      if (!index) model?.draw(reduced.matches ? 0 : symbol ? p : position, index, yaw);
    }
    function schedule(){ if(!frame) frame=requestAnimationFrame(draw); }
    const observer=new ResizeObserver(()=>{model?.resize();schedule();});
    observer.observe(canvas);
    observer.observe(track);
    const down=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId);};
    function move(e){
      if(!canvas.hasPointerCapture(e.pointerId)) return;
      yaw+=(e.clientX-start)*.014;
      start=e.clientX;
      schedule();
    }
    function key(e){
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
        e.preventDefault();
        yaw+=e.key==="ArrowRight"?.3:-.3;
        schedule();
      }
    }
    canvas.addEventListener("pointerdown",down);
    canvas.addEventListener("pointermove",move);
    canvas.addEventListener("keydown",key);
    window.addEventListener("scroll",schedule,{passive:true});
    reduced.addEventListener("change",schedule);
    return ()=>{
      observer.disconnect();
      window.removeEventListener("scroll",schedule);
      reduced.removeEventListener("change",schedule);
      canvas.removeEventListener("pointerdown",down);
      canvas.removeEventListener("pointermove",move);
      canvas.removeEventListener("keydown",key);
      cancelAnimationFrame(frame);
      model?.dispose();
    };
  },[area, symbol, setChapter, count]);
  return <div className="machine">
          {project && <Device key={project} project={project}/>}
          <canvas style={project ? {visibility:"hidden",position:"absolute"} : undefined} ref={view} tabIndex={fallback?-1:0} aria-label={id?"Putar komputer dengan tombol panah kiri dan kanan":"Rotate computer with left and right arrows"}/>
          {!project && (fallback ? <div className="pixel">{symbol || "</>"}</div> : <small><FiMove/> {id?"Geser untuk memutar":"Drag to rotate"}</small>)}
        </div>;
}
