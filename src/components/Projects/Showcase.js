import React, { useState } from "react";
import { FiArrowUpRight, FiCpu, FiFilm, FiPlayCircle } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

const demos = [
  ["Sneakers", "Take Flux 01 apart layer by layer, then rotate the shoe in the catalogue.", "Bongkar lapisan Flux 01 satu per satu, lalu putar sepatunya di katalog."],
  ["Timepiece", "Look inside a mechanical watch and customize its design.", "Lihat mekanisme di balik jam tangan dan sesuaikan desainnya."],
  ["Motors", "Assemble a motorcycle and try different wheels and exhausts.", "Rakit motor dan coba kombinasi roda serta knalpot."],
  ["Airlines", "Go from hangar to cockpit and choose a seat.", "Jelajahi hanggar hingga kokpit dan pilih kursi."],
  ["Railway", "Configure a train and see the tracks from the driver’s seat.", "Atur rangkaian kereta dan lihat rel dari kursi masinis."],
  ["Cargo", "Follow a container from the depot to the truck and ship.", "Ikuti perjalanan kontainer dari depo ke truk dan kapal."],
  ["Burger", "Separate eight layers and build your own burger.", "Pisahkan delapan lapisan dan racik burger sendiri."],
  ["Residence", "Watch a villa take shape, then explore the floor plan.", "Saksikan pembangunan vila lalu jelajahi denahnya."]
];

const channels = [
  ["naltech.ai", FiCpu, "AI & tech", "AI & teknologi"],
  ["nalatoon.id", FiPlayCircle, "Animation", "Animasi"],
  ["nalaclip.id", FiFilm, "Video clips", "Klip video"]
];

export default function Showcase() {
  const id = useLanguage().language === "id";
  const [active, select] = useState(0);
  const [title, english, indonesia] = demos[active];
  const slug = title.toLowerCase();
  return <>
    <section className="collection" id="studio">
      <h2>3D Studio<span>.</span></h2>
      <div className="demo-browser">
        <div className="demo-list">
          {demos.map(([name], i) => <button key={name} aria-pressed={i === active} onClick={() => select(i)}>
            <small>0{i + 1}</small>{name}
          </button>)}
        </div>
        <a className="demo-preview" href={"https://studio.naltech.web.id/demo/nala-" + slug} target="_blank" rel="noreferrer">
          <img key={slug} src={"/nala/" + slug + ".webp"} alt="" />
          <div aria-live="polite">
            <h3>Nala {title}</h3>
            <p>{id ? indonesia : english}</p>
          </div>
          <strong>{id ? "Buka demo" : "Live demo"} <FiArrowUpRight/></strong>
        </a>
      </div>
    </section>
    <section className="collection" id="creator">
      <h2>{id ? "Kanal kreator" : "Creator channels"}<span>.</span></h2>
      <p>{id ? "Saya membuat dan mengelola konten di Instagram, YouTube, TikTok dan Facebook." : "I create and manage content across Instagram, YouTube, TikTok and Facebook."}</p>
      <div className="channels">
        {channels.map(([handle, Icon, en, local]) =>
          <a key={handle} target="_blank" rel="noreferrer" href={"https://www.instagram.com/" + handle + "/"}>
            <Icon size={40}/><FiArrowUpRight size={24}/>
            <strong>@{handle}</strong>Instagram / {id ? local : en}
          </a>)}
      </div>
      <a className="creator-links" href="https://linktr.ee/zainalsalamun" target="_blank" rel="noreferrer">
        {id ? "Demo studio gratis & tools lokal" : "Free studio demos & local tools"} <FiArrowUpRight/>
      </a>
    </section>
  </>;
}
