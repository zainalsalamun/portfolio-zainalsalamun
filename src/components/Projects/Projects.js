import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import PageIntro from "../PageIntro";
import pos from "../../Assets/Projects/pos/pos1.jpeg";
import ezyhr from "../../Assets/Projects/ezyhr/ezyhr1.jpeg";
import puskesmasbgr from "../../Assets/Projects/puskesmasbogor/puskesmasbogor2.jpeg";
import catatanapps from "../../Assets/Projects/etc/catatanapps.jpeg";
import firebasechat from "../../Assets/Projects/etc/firebasechat.jpeg";
import movieapp from "../../Assets/Projects/etc/movieapp.jpeg";
import salamubank from "../../Assets/Projects/etc/salamubank.jpeg";
import ecommerce from "../../Assets/Projects/etc/ecommerce.jpeg";
import todoapp from "../../Assets/Projects/etc/todoapp.jpeg";
import movieapp2 from "../../Assets/Projects/etc/movieapp2.jpeg";
import ekatalog from "../../Assets/Projects/etc/ekatalogshowroom.jpeg";
import revampflashcoffe from "../../Assets/Projects/etc/revampflashcoffe.jpeg";
import ikea from "../../Assets/Projects/etc/ikea.jpeg";
import { useLanguage } from "../../context/LanguageContext";
import HospitalGallery from "./HospitalGallery";
import Showcase from "./Showcase";

export const projects = [
  {
    slug: "msp",
    title: "Masjid Sejuta Pemuda · Phase 3",
    en: "A production Flutter application modernization featuring MSPay/Xendit payment orchestration for donations, Event and Kajian registration, wallet top-ups, and Coffee Bar/POS; QRIS, Virtual Account and manual transfer flows; transaction history and payment recovery; Exam and Certification modules; family subscriptions; and a complete light/dark glassmorphism redesign.",
    id: "Modernisasi aplikasi Flutter production dengan orkestrasi pembayaran MSPay/Xendit untuk donasi, registrasi Event dan Kajian, top-up wallet, serta Coffee Bar/POS; flow QRIS, Virtual Account, dan transfer manual; riwayat serta recovery pembayaran; Modul Ujian dan Sertifikasi; family subscription; dan redesign glassmorphism light/dark secara menyeluruh.",
    tech: "Flutter • BLoC/Cubit • MSPay/Xendit • ObjectBox • Freezed",
    sourceLabel: "Production Mobile App",
    demoLabel: "Android",
    demoLink: "https://play.google.com/store/apps/details?id=com.hawnan.msp",
    iosLink:
      "https://apps.apple.com/id/app/masjid-sejuta-pemuda/id6777368076?l=id",
    coverTone: "mint",
  },
  {
    slug: "yokke",
    title: "IMS Mobile Application",
    en: "A production Flutter application for field operations at Yokke, covering EDC monitoring, preventive and corrective maintenance work orders, GPS-stamped photo uploads, stock opname, validation flows, and offline data synchronization.",
    id: "Aplikasi Flutter untuk operasional lapangan di Yokke yang mencakup monitoring EDC, work order preventive dan corrective maintenance, unggah foto dengan GPS, stock opname, alur validasi, serta sinkronisasi data offline.",
    tech: "Flutter • Clean Architecture • Offline-first • GPS",
    sourceLabel: "LinkedIn",
    demoLabel: "LinkedIn",
    demoLink: "https://www.linkedin.com/in/zainal-salamun-660a9598/",
    coverTone: "lime",
  },
  {
    title: "Yokke Biz Lite (YBL)",
    imgPath: pos,
    sourceLabel: "Binar Academy · Point of Sale",
    tech: "Flutter • GetX • Dio • QRIS",
    en: "I integrated OTP verification, bank transfers and QRIS payments into a mobile point-of-sale app. Merchants can manage a catalogue and sell digital products such as airtime and data packages.",
    id: "Saya mengintegrasikan verifikasi OTP, transfer bank, dan pembayaran QRIS ke aplikasi kasir mobile. Pedagang dapat mengelola katalog dan menjual produk digital seperti pulsa dan paket data.",
    screens: [
      { en: "Store overview", id: "Beranda toko", left: 3.8 },
      { en: "Product catalogue", id: "Katalog produk", left: 34 },
      { en: "Digital products", id: "Produk digital", left: 65.7 },
    ],
  },
  {
    title: "Yokke Biz Lite Kiosk",
    sourceLabel: "YBL · Self-service Kiosk",
    tech: "Flutter • QRIS • Card payments",
    en: "A self-service ordering kiosk for dine-in and takeaway. Customers browse the menu, adjust quantities and review their order before choosing cash, QRIS or a debit or credit card.",
    id: "Kios pemesanan mandiri untuk makan di tempat atau bawa pulang. Pelanggan bisa memilih menu, mengatur jumlah, dan memeriksa pesanan sebelum memilih pembayaran tunai, QRIS, atau kartu debit maupun kredit.",
    screens: [
      { en: "Dine-in or takeaway", id: "Pilihan layanan", src: "/screens/kiosk/service.webp" },
      { en: "Menu selection", id: "Pilihan menu", src: "/screens/kiosk/menu.webp" },
      { en: "Order review", id: "Ringkasan pesanan", src: "/screens/kiosk/order.webp" },
      { en: "Payment methods", id: "Metode pembayaran", src: "/screens/kiosk/payment.webp" },
    ],
  },
  {
    title: "Open Loyalty",
    sourceLabel: "Yokke",
    tech: "Web • Rewards",
    screens: [
      { en: "My rewards · Points balance and redemption", id: "Hadiah saya · Saldo dan penukaran poin", src: "/screens/open-loyalty.webp" },
    ],
    en: "I contributed to Open Loyalty at Yokke. Members can check their points balance, review past transactions and see which rewards they can redeem.",
    id: "Saya ikut mengembangkan Open Loyalty di Yokke. Anggota dapat melihat saldo poin, menelusuri riwayat transaksi, dan memilih hadiah yang bisa ditukar dengan poin mereka.",
  },
  {
    title: "Yokke Loyalty",
    sourceLabel: "Yokke",
    tech: "Customer loyalty",
    coverTone: "ocean",
    en: "I helped develop Yokke Loyalty, a program designed to encourage repeat business by rewarding returning customers.",
    id: "Saya ikut mengembangkan Yokke Loyalty, program yang dirancang untuk mendorong pelanggan kembali bertransaksi melalui pemberian hadiah.",
  },
  {
    title: "Naltech Studio",
    sourceLabel: "Naltech",
    tech: "Next.js • 3D Scrollytelling",
    imgPath: "/screens/naltech-studio.webp",
    en: "A web design and development studio for small businesses and brands. Visitors can try live demos, from coffee shop landing pages to interactive 3D product showcases.",
    id: "Studio desain dan pengembangan web untuk UMKM dan merek. Pengunjung bisa mencoba demo langsung, mulai dari halaman promosi kedai kopi hingga katalog produk 3D interaktif.",
    demoLink: "https://studio.naltech.web.id/",
  },
  {
    title: "MoniMate AI Finance",
    en: "An offline-first personal finance application with hybrid AI receipt scanning using Gemini and ML Kit, multi-wallet support, smart budgets, financial health insights, recurring transactions, reports, and Google Drive sync.",
    id: "Aplikasi keuangan pribadi offline-first dengan pemindai struk AI menggunakan Gemini dan ML Kit, multi-wallet, smart budget, insight kesehatan finansial, transaksi berulang, laporan, dan sinkronisasi Google Drive.",
    tech: "Flutter • GetX • Hive • Gemini • ML Kit",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/moni_mate_flutter",
    coverTone: "ocean",
  },
  {
    title: "CV Craft AI",
    en: "An AI-powered CV builder featuring CV parsing, job-description match analysis, AI-assisted summaries and bullet rewrites, nine customizable templates, real-time preview, authentication, and PDF export.",
    id: "CV builder berbasis AI dengan parsing CV, analisis kecocokan job description, pembuatan ringkasan dan penulisan ulang bullet, sembilan template, preview real-time, autentikasi, dan ekspor PDF.",
    tech: "React • TypeScript • Supabase • Gemini • Tailwind",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/cv-craft-ai",
    demoLink: "https://cv-craft-ai-ten.vercel.app",
    coverTone: "violet",
  },
  {
    title: "SehatKu HMS",
    en: "A multi-role Flutter hospital management system for patients, doctors, and administrators, including appointment booking, QR check-in, queues, medical records, prescriptions, analytics, and an OpenAPI-ready backend contract.",
    id: "Sistem manajemen rumah sakit multi-role berbasis Flutter untuk pasien, dokter, dan admin, dengan booking, QR check-in, antrean, rekam medis, resep, analytics, dan kontrak backend berbasis OpenAPI.",
    tech: "Flutter • NestJS • Prisma • PostgreSQL",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/sehatku_hms",
    ghLabel: "HMS",
    secondaryGhLink: "https://github.com/zainalsalamun/sehatku_hms_mobile",
    secondaryGhLabel: "Mobile",
    coverTone: "coral",
  },
  {
    title: "Mobile Sekolah",
    en: "A modular Flutter school application for students and teachers with role-specific dashboards, attendance, grades, schedules, announcements, reusable components, and GetX dependency injection.",
    id: "Aplikasi sekolah modular berbasis Flutter untuk siswa dan guru dengan dashboard sesuai role, absensi, nilai, jadwal, pengumuman, komponen reusable, dan dependency injection GetX.",
    tech: "Flutter • GetX • Modular Architecture",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/mobile_sekolah_apps",
    coverTone: "sky",
  },
  {
    title: "Flutter UI Clone Showcase",
    en: "A curated Flutter showcase containing more than twenty mobile UI explorations inspired by products such as Bibit, Gojek, Livin, OVO, ShopeePay, Pintu, Traveloka, Talenta, TIX ID, and other original concepts.",
    id: "Showcase Flutter berisi lebih dari dua puluh eksplorasi UI mobile yang terinspirasi dari Bibit, Gojek, Livin, OVO, ShopeePay, Pintu, Traveloka, Talenta, TIX ID, dan berbagai konsep original.",
    tech: "Flutter • Dart • UI Engineering",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_project_clone",
    coverTone: "amber",
  },
  {
    title: "KAI Access UI",
    en: "A Flutter UI exploration of the KAI Access experience, including home, promotions, profile, train search, ticket booking, seat selection, food ordering, payment, and insurance screens.",
    id: "Eksplorasi UI Flutter untuk pengalaman KAI Access yang mencakup beranda, promo, profil, pencarian kereta, pemesanan tiket, pemilihan kursi, pesan makanan, pembayaran, dan asuransi.",
    tech: "Flutter • Dart • Mobile UI",
    sourceLabel: "LinkedIn + GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter-kai-access",
    demoLink: "https://www.linkedin.com/in/zainal-salamun-660a9598/",
    demoLabel: "LinkedIn",
    coverTone: "rail",
  },
  {
    slug: "myringnet",
    title: "MyRingNet ISP Management",
    en: "A full-stack ISP operations platform for PT Ring Media Nusantara, covering customers, partners, service packages, invoices, payments, finance, documents, support tickets, POP and Radius infrastructure, usage analytics, maps, notifications, and production deployment workflows.",
    id: "Platform operasional ISP full-stack untuk PT Ring Media Nusantara yang mencakup pelanggan, mitra, paket layanan, invoice, pembayaran, keuangan, dokumen, support ticket, infrastruktur POP dan Radius, analytics penggunaan, peta, notifikasi, serta deployment production.",
    tech: "Next.js • React • Express • Prisma • PostgreSQL • Docker",
    sourceLabel: "PT Ring Media Nusantara",
    ghLabel: "Frontend",
    ghLink: "https://github.com/zainalsalamun/my-ringnet-frontend",
    secondaryGhLabel: "Backend",
    secondaryGhLink: "https://github.com/zainalsalamun/my-ringnet-backend",
    coverTone: "ringnet",
  },
  {
    title: "Ringnet Invoice Management",
    en: "A full-stack ISP billing system with customer and invoice management, payment statuses and proof uploads, finance records, dynamic payment methods, support chat tracking, JWT-protected staff access, PDF and QR generation, WhatsApp-ready billing, and production logging.",
    id: "Sistem billing ISP full-stack dengan pengelolaan pelanggan dan invoice, status serta bukti pembayaran, pencatatan keuangan, metode pembayaran dinamis, support chat tracking, akses staf berbasis JWT, PDF dan QR, tagihan siap WhatsApp, serta logging production.",
    tech: "React • MUI • Express • PostgreSQL • JWT • jsPDF",
    sourceLabel: "PT Ring Media Nusantara",
    ghLabel: "Frontend",
    ghLink: "https://github.com/zainalsalamun/invoice-web",
    secondaryGhLabel: "Backend",
    secondaryGhLink: "https://github.com/zainalsalamun/ringnet-invoice-backend",
    demoLink: "https://invoice-web-ruby.vercel.app",
    coverTone: "paper",
  },
  {
    title: "Flutter Product CRUD",
    en: "A Flutter product-management application demonstrating MVC separation, Provider state management, Dio networking and interceptors, persistent authentication, and complete CRUD integration with a Laravel API.",
    id: "Aplikasi pengelolaan produk Flutter yang mendemonstrasikan pola MVC, state management Provider, networking dan interceptor Dio, autentikasi persisten, serta integrasi CRUD lengkap dengan Laravel API.",
    tech: "Flutter • Provider • Dio • MVC • Laravel",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_dio_provider",
    coverTone: "mint",
  },
  {
    title: "OCBC Nyala Bisnis",
    tech: "Flutter • QRIS • Mobile & Tablet",
    sourceLabel: "OCBC × Yokke",
    screens: [
      { en: "Merchant onboarding", id: "Pengenalan aplikasi merchant", src: "/screens/ocbc/welcome.webp" },
      { en: "QRIS history before the first payment", id: "Riwayat QRIS sebelum pembayaran pertama", src: "/screens/ocbc/history.webp" },
      { en: "Merchant support", id: "Bantuan merchant", src: "/screens/ocbc/help.webp" },
    ],
    en: "A Flutter merchant application developed for OCBC NISP and Yokke. The product helps micro and small businesses accept static QRIS payments and manage daily merchant operations.",
    id: "Aplikasi merchant berbasis Flutter untuk OCBC NISP dan Yokke. Produk ini membantu usaha mikro dan kecil menerima pembayaran QRIS statis serta mengelola operasional harian.",
  },
  {
    title: "EzyHR Attendance",
    imgPath: ezyhr,
    en: "An employee attendance product with workforce, leave, overtime, and reporting features designed to make HR operations faster and more accurate.",
    id: "Produk absensi karyawan dengan fitur pengelolaan tenaga kerja, cuti, lembur, dan laporan untuk membuat operasional HR lebih cepat dan akurat.",
  },
  {
    title: "Pertamedika IHC · Reservasi",
    sourceLabel: "Pertamedika IHC",
    en: "Patients select a hospital, register with their medical record number and date of birth, then find a doctor and book an outpatient visit for themselves or another patient. The app provides a booking QR code, reservation history and medical summaries.",
    id: "Pasien memilih rumah sakit, mendaftar dengan nomor rekam medis dan tanggal lahir, lalu mencari jadwal dokter dan memesan kunjungan rawat jalan untuk diri sendiri atau pasien lain. Aplikasi juga menyediakan kode QR reservasi, riwayat kunjungan, dan resume medis.",
    screens: [
      { en: "Patient dashboard", id: "Beranda pasien", src: "/screens/ihc/home.webp" },
      { en: "Hospital selection", id: "Pilih rumah sakit", src: "/screens/ihc/hospital.webp" },
      { en: "Patient registration", id: "Pendaftaran pasien", src: "/screens/ihc/register.webp" },
      { en: "Doctor schedule search", id: "Pencarian jadwal dokter", src: "/screens/ihc/schedule.webp" },
      { en: "Add another patient", id: "Tambah pasien lain", src: "/screens/ihc/add.webp" },
      { en: "Hospital profile", id: "Profil rumah sakit", src: "/screens/ihc/info.webp" },
    ],
  },
  {
    title: "Puskesmas Bogor Apps",
    imgPath: puskesmasbgr,
    en: "A public healthcare application that lets patients schedule outpatient visits, review doctor availability, and access reservation and medical information.",
    id: "Aplikasi layanan kesehatan publik untuk membuat reservasi rawat jalan, melihat ketersediaan dokter, serta mengakses informasi reservasi dan medis.",
  },
  {
    title: "Pertamedika IHC · Mobile Dokter",
    sourceLabel: "Pertamedika IHC",
    en: "Doctors register with their employee code and date of birth. A monthly calendar distinguishes practice days from days with bookings. Doctors can also review patient reservations and medical summaries.",
    id: "Dokter mendaftar dengan kode pegawai dan tanggal lahir. Kalender bulanan membedakan hari praktik dan hari yang sudah memiliki reservasi. Dokter juga dapat melihat daftar pasien yang memesan kunjungan dan resume medis.",
    screens: [
      { en: "Doctor dashboard", id: "Beranda dokter", src: "/screens/ihc/doctor.webp" },
      { en: "Doctor registration", id: "Pendaftaran dokter", src: "/screens/ihc/signup.webp" },
      { en: "Practice calendar", id: "Kalender praktik", src: "/screens/ihc/calendar.webp" },
    ],
  },
  {
    title: "Credit Notes App",
    imgPath: catatanapps,
    en: "A native Android application built with Java for recording mobile-credit purchases and keeping lightweight transaction notes.",
    id: "Aplikasi Android native berbasis Java untuk mencatat pembelian pulsa dan menyimpan catatan transaksi sederhana.",
  },
  {
    title: "Firebase Chat",
    imgPath: firebasechat,
    en: "A real-time chat application built with native Android, Java, and Firebase Realtime Database.",
    id: "Aplikasi percakapan real-time yang dibangun dengan Android native, Java, dan Firebase Realtime Database.",
  },
  {
    title: "Android Movie App",
    imgPath: movieapp,
    en: "A native Android and Kotlin application for discovering movies and exploring detailed movie information.",
    id: "Aplikasi Android native berbasis Kotlin untuk menemukan film dan melihat informasi film secara terperinci.",
  },
  {
    title: "Salamu Bank UI",
    imgPath: salamubank,
    en: "A Flutter banking interface exploration focused on translating a modern financial product design into reusable mobile components.",
    id: "Eksplorasi antarmuka perbankan berbasis Flutter yang berfokus pada penerjemahan desain produk finansial modern menjadi komponen mobile reusable.",
    ghLink: "https://github.com/zainalsalamun/bank_salamu_master",
  },
  {
    title: "Flutter E-commerce",
    imgPath: ecommerce,
    en: "A Flutter commerce application featuring authentication, product browsing, checkout, persistence, and Provider-based state management.",
    id: "Aplikasi commerce berbasis Flutter dengan autentikasi, katalog produk, checkout, penyimpanan data, dan state management menggunakan Provider.",
    ghLink: "https://github.com/zainalsalamun/shoes_project",
  },
  {
    title: "Flutter Todo App",
    imgPath: todoapp,
    en: "A focused task-management application built with Flutter and SQLite for reliable local data persistence.",
    id: "Aplikasi pengelolaan tugas berbasis Flutter dan SQLite untuk penyimpanan data lokal yang andal.",
    ghLink: "https://github.com/zainalsalamun/flutter_todoapp",
  },
  {
    title: "Flutter Movie App",
    imgPath: movieapp2,
    en: "A cross-platform movie discovery interface built with Flutter and Dart.",
    id: "Antarmuka pencarian film lintas platform yang dibangun menggunakan Flutter dan Dart.",
    ghLink: "https://github.com/zainalsalamun/movie_app_screen",
  },
  {
    title: "E-catalog Showroom",
    imgPath: ekatalog,
    en: "A product presentation created with the Flutter User Group Indonesia community, covering the concept and development of a mobile showroom catalog.",
    id: "Presentasi produk hasil kolaborasi dengan komunitas Flutter User Group Indonesia yang membahas konsep dan pengembangan katalog showroom mobile.",
    demoLink:
      "https://media.licdn.com/dms/document/media/D561FAQHTzgvWk7r3Dw/feedshare-document-pdf-analyzed/0/1697457662114?e=1717027200&v=beta&t=CLphrD_rD2qzpcVmOWCnBnt2WmcIdIG1ywosICNVgqI",
  },
  {
    title: "Flash Coffee Redesign",
    imgPath: revampflashcoffe,
    en: "A product-management case study from Binar Academy, created in collaboration with a UI/UX team to rethink the Flash Coffee mobile experience.",
    id: "Studi kasus product management dari Binar Academy yang dibuat bersama tim UI/UX untuk merancang ulang pengalaman mobile Flash Coffee.",
    demoLink: "https://www.behance.net/gallery/166689967/Revamp-Flash-Coffee-App-2023",
  },
  {
    title: "IKEA Store Redesign",
    imgPath: ikea,
    en: "A full-stack e-commerce capstone built with React, Node.js, Express, and PostgreSQL as part of the Binar Academy program.",
    id: "Proyek akhir e-commerce full-stack yang dibangun dengan React, Node.js, Express, dan PostgreSQL dalam program Binar Academy.",
    demoLink: "https://binar-platinum-frontend.vercel.app",
    ghLink: "https://github.com/zainalsalamun/binar-platinum-frontend",
  },
];

function Projects() {
  const { language } = useLanguage();

  return (
    <Container fluid className="project-section">
      <PageIntro page="projects" />
      <Container>
        <HospitalGallery />
        <Showcase />
        <h2 className="project-heading" id="apps">Mobile & Web</h2>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project) => (
            <Col md={4} className="project-card" key={project.title}>
              <ProjectCard
                screens={project.screens}
                slug={project.slug}
                imgPath={project.slug ? `/screens/${project.slug}.webp` : project.imgPath}
                title={project.title}
                description={project[language]}
                tech={project.tech}
                sourceLabel={project.sourceLabel}
                demoLabel={project.demoLabel}
                coverTone={project.coverTone}
                ghLink={project.ghLink}
                ghLabel={project.ghLabel}
                secondaryGhLink={project.secondaryGhLink}
                secondaryGhLabel={project.secondaryGhLabel}
                demoLink={project.demoLink}
                iosLink={project.iosLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
