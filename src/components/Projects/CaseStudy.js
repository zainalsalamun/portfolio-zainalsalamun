import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Device from "../Home/Device";
import { projects } from "./Projects";

const studies = {
  yokke: {
    role: "Yokke / Assistant Manager – Mobile Developer",
    en: [
      "Field technicians need to record visits even when a site has no signal. Each work order needs evidence tied to the right EDC terminal.",
      "I built preventive and corrective maintenance flows. Technicians track a terminal by serial number, record its condition and attach photos with GPS coordinates and timestamps.",
      "The Flutter app keeps work available offline. Validation depends on the work type, and the app syncs records with the IMS backend once a connection returns.",
      "Technicians can document visits on site. The operations team can review visit status and reconcile devices during inventory checks."
    ],
    id: [
      "Teknisi harus mencatat kunjungan meski lokasi tidak memiliki sinyal. Setiap tugas perlu bukti yang terhubung ke mesin EDC yang tepat.",
      "Saya membangun alur pemeliharaan rutin dan perbaikan. Teknisi dapat melacak nomor seri EDC, mencatat kondisinya, dan melampirkan foto dengan koordinat GPS dan waktu pengambilan.",
      "Aplikasi Flutter menyimpan catatan saat offline. Aturan validasi mengikuti jenis tugas, lalu aplikasi menyinkronkan data dengan backend IMS saat jaringan tersedia.",
      "Teknisi bisa mendokumentasikan kunjungan di lokasi. Tim operasional dapat memeriksa status kunjungan dan mencocokkan perangkat saat stok opname."
    ]
  },
  msp: {
    role: "HAWNAN Tech / Mobile Developer",
    en: [
      "Donations, event registrations and wallet top-ups share a payment system. Users need to know if a payment succeeded even after leaving the app to pay.",
      "I integrated MSPay and Xendit, added QRIS, virtual accounts and manual transfers, and built the expiry countdown and transaction history.",
      "The Flutter interface uses BLoC and Cubit to manage screen state and Dio for API calls. I implemented payment status recovery and a shared light and dark theme.",
      "Users can return to check a payment and review past transactions. I also added family plans and downloadable certificates generated after exams."
    ],
    id: [
      "Donasi, pendaftaran acara, dan isi saldo memakai sistem pembayaran yang sama. Pengguna perlu mengetahui hasil transaksi setelah keluar dari aplikasi untuk membayar.",
      "Saya mengintegrasikan MSPay dan Xendit, menambahkan QRIS, virtual account, dan transfer manual, serta membuat hitung mundur pembayaran dan riwayat transaksi.",
      "Antarmuka Flutter memakai BLoC dan Cubit untuk mengatur kondisi layar serta Dio untuk mengakses API. Saya membangun pemulihan status transaksi dan tema terang serta gelap.",
      "Pengguna bisa kembali untuk memeriksa pembayaran dan melihat transaksi sebelumnya. Saya juga menambahkan paket keluarga dan sertifikat yang otomatis dibuat setelah ujian."
    ]
  },
  myringnet: {
    role: "RingNet / Full Stack Engineer",
    en: [
      "An internet provider needs to connect each customer account with a plan, network session, invoice and support history. Staff in different roles need different access.",
      "I built MyRingNet dashboards for billing, internet usage, customer locations and tickets. I also implemented network modules for points of presence, RADIUS routers and session history.",
      "The React and Next.js interface connects to Express REST APIs with JWT authentication and role checks. Prisma manages PostgreSQL data, with Docker and GitHub Actions for deployment.",
      "Staff can follow a customer from account setup to billing and support. They can check payment status alongside network usage when investigating a ticket."
    ],
    id: [
      "Penyedia internet perlu menghubungkan akun pelanggan dengan paket, sesi jaringan, tagihan, dan riwayat bantuan. Hak akses tiap staf juga berbeda.",
      "Saya membangun dashboard MyRingNet untuk tagihan, penggunaan internet, peta pelanggan, dan tiket. Saya juga membuat modul POP, router RADIUS, dan riwayat sesi.",
      "Antarmuka React dan Next.js terhubung ke REST API Express dengan autentikasi JWT dan pemeriksaan peran. Prisma mengelola data PostgreSQL, sedangkan Docker dan GitHub Actions mendukung deployment.",
      "Staf bisa mengikuti proses dari pembuatan akun hingga penagihan dan dukungan. Saat menangani tiket, staf dapat memeriksa status pembayaran dan pemakaian jaringan."
    ]
  }
};

export default function CaseStudy() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const id = language === "id";
  const project = projects.find(item => item.slug === slug);
  if (!project) return <Navigate to="/project" replace/>;
  const study = studies[slug];
  const titles = id ? ["Tantangan","Kontribusi saya","Arsitektur","Hasil"] :
    ["Challenge","My contribution","Architecture","Outcome"];
  const links = [[project.demoLink, project.demoLabel],[project.iosLink,"iOS"],
    [project.ghLink,project.ghLabel],[project.secondaryGhLink,project.secondaryGhLabel]];
  return <main className="case-page">
    <div className="container">
      <Link to="/project#apps"><FiArrowLeft aria-hidden="true"/> {id ? "Semua proyek" : "All projects"}</Link>
      <div className="case-layout">
        <article>
          <div className="tag"><i/>{study.role}</div>
          <h1>{project.title}</h1>
          <p>{project.tech}</p>
          {study[language].map((text,i) => <section key={titles[i]}>
            <h2><small aria-hidden="true">0{i+1}</small>{titles[i]}</h2><p>{text}</p>
          </section>)}
          <div className="actions">{links.map(([url,label]) => url &&
            <a key={url} href={url} target="_blank" rel="noreferrer">{label} <FiArrowUpRight aria-hidden="true"/></a>)}</div>
        </article>
        <aside><Device key={slug} project={slug}/></aside>
      </div>
    </div>
  </main>;
}
