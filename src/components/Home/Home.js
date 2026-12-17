import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import Machine from "./Machine";
import "./story.css";

function Home() {
  const { t, language } = useLanguage();
  const id = language === "id";
  const area = useRef(null);
  const [chapter, setChapter] = useState(0);
  const chapters = [
    ["Zainal", "Salamun", t("brand.role"), id ?
      "Saya developer fullstack dan mobile di Jakarta. Saya juga membuat pengalaman web 3D dan konten digital." :
      "I’m a full-stack and mobile developer based in Jakarta. I also create interactive 3D websites and digital content."],
    ["Yokke", "IMS", "Android / Flutter", id ?
      "Untuk tim lapangan Yokke, saya membangun aplikasi yang mencatat kunjungan dan menyinkronkan foto saat koneksi kembali." :
      "I built offline workflows for Yokke’s field teams so they can log visits and sync photos when connectivity returns.", "yokke"],
    ["Masjid Sejuta", "Pemuda", "Flutter / MSPay", id ?
      "Saya membangun alur donasi dari pemilihan metode pembayaran hingga pengecekan status transaksi." :
      "I built the donation flow from choosing a payment method to checking whether a payment went through.", "msp"],
    [id ? "Reservasi" : "Hospital", id ? "Rumah Sakit" : "Booking", "Buana Varia Komputama / Android", id ?
      "Saya mengembangkan aplikasi Android untuk membantu pasien mencari jadwal dokter dan mendaftar rawat jalan di delapan rumah sakit." :
      "I built Android apps that help patients check doctor schedules and book outpatient visits at eight hospitals.", "bvk"],
    ["MyRing", "Net", "React / Node.js", id ?
      "Saya membangun MyRingNet untuk membantu tim ISP mengelola layanan pelanggan, tagihan, dan tiket bantuan di satu tempat." :
      "I built MyRingNet to bring customer accounts, billing and support tickets together for an internet provider.", "myringnet"],
    ["Nala", "Studio", "3D / Web", id ?
      "Jelajahi delapan demo interaktif, dari lapisan sepatu Flux 01 hingga bagian dalam jam mekanis." :
      "Explore eight interactive demos, from the layers of the Flux 01 sneaker to the inner workings of a mechanical watch.", "nala"],
    [id ? "Mari" : "Let’s", id ? "Berkarya" : "Build", "<ZS>_", id ?
      "Ada ide aplikasi atau web interaktif? Ceritakan siapa penggunanya dan masalah yang ingin kamu pecahkan." :
      "Have an app or interactive website in mind? Tell me who it’s for and what problem you want to solve."]
  ];
  const [first,second,label,description,project]=chapters[chapter];
  function jump(i){
    const track=area.current;
    window.scrollBy({top:track.getBoundingClientRect().top+(track.offsetHeight-track.firstElementChild.offsetHeight)*i/(chapters.length-1),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <main className="story" style={{height:chapters.length*100+"svh"}} ref={area}>
    <div className="stage">
      <div className="scene">
        <div className="copy">
          <div key={chapter} className="chapter">
            <div className="tag"><i/>{label}</div>
            <h1 className={project==="msp"||project==="bvk"?"long-title":""}>{first} <br/>{second}<span>.</span></h1>
            <p>{description}</p>
          </div>
          <div className="actions">
            {chapter === chapters.length-1 ?
              <a href="mailto:zainalsalamun@gmail.com">{t("nav.contact")} <FiArrowUpRight/></a> :
              project === "bvk" ?
                <Link to="/project#bvk">{id ? "Lihat 8 aplikasi" : "Explore 8 apps"} <FiArrowUpRight/></Link> :
              project && project !== "nala" ?
                <Link to={"/project/"+project}>{id?"Studi kasus":"Case study"} <FiArrowUpRight/></Link> :
                <Link to={project ? "/project#studio" : "/project"}>{project ? "3D Studio" : t("hero.work")} <FiArrowUpRight/></Link>}
            <Link to={project?"/project":"/resume"}>{t(project?"nav.projects":"hero.resume")} <FiArrowUpRight/></Link>
          </div>
        </div>
        <Machine area={area} setChapter={setChapter} project={chapter === chapters.length-1 ? "logo" : project} count={chapters.length}/>
      </div>
      <div className="rail">
        {chapter<chapters.length-1 ? <button onClick={()=>jump(chapter+1)}><FiArrowDown/> {id?"Gulir untuk lanjut":"Scroll to explore"}</button> :
          <a href="mailto:zainalsalamun@gmail.com">{t("nav.contact")} <FiArrowUpRight/></a>}
        <div>0{chapter+1} {chapters.map(([name,,title],i)=>
          <button key={name} aria-label={name+" / "+title} aria-pressed={chapter===i} onClick={()=>jump(i)}/> )} 0{chapters.length}</div>
      </div>
    </div>
  </main>;
}
export default Home;
