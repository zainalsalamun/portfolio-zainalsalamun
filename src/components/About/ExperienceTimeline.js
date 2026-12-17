import { hospitalApps } from "../Projects/hospitalApps";
import React from "react";
import Modal from "react-bootstrap/Modal";
import { FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

const experiences = [
  {
    company: "Yokke",
    role: { en: "Assistant Manager – Mobile Developer", id: "Assistant Manager – Mobile Developer" },
    details: {
      en: "Full-time · Greater Jakarta, Indonesia",
      id: "Purnawaktu · Jakarta Raya, Indonesia",
    },
    period: { en: "Dec 2024 — Present", id: "Des 2024 — Sekarang" },
    highlights: {
      en: [
        "Developing and maintaining a Flutter Inventory Management System for Android field operations using clean architecture and scalable state management.",
        "Working with product and backend teams to integrate IMS APIs so technicians can work offline and sync updates when connectivity returns.",
        "Implementing EDC monitoring, including serial number tracking, device status, and condition.",
        "Building preventive and corrective maintenance work orders with assignment, visit, pending, completion, and validation flows.",
        "Delivering photo uploads with GPS coordinates, timestamp watermarks and location names, stock opname, asset reconciliation, and offline synchronization.",
      ],
      id: [
        "Mengembangkan dan memelihara Inventory Management System Flutter untuk operasional lapangan Android dengan clean architecture dan state management yang skalabel.",
        "Bekerja sama dengan tim produk dan backend untuk mengintegrasikan API IMS agar teknisi bisa bekerja offline dan menyinkronkan data saat koneksi kembali.",
        "Membangun monitoring EDC yang mencakup serial number, status perangkat, dan kondisi perangkat.",
        "Mengembangkan work order preventive dan corrective maintenance dengan assignment, status kunjungan, pending, selesai, dan validasi.",
        "Mengimplementasikan unggahan foto dengan koordinat GPS, tanda waktu, dan nama lokasi, stock opname, rekonsiliasi aset, serta sinkronisasi offline.",
      ],
    },
    stack: ["Flutter", "Android", "Clean Architecture", "Offline-first", "REST API"],
  },
  {
    company: "PT Ring Media Nusantara (RingNet)",
    role: { en: "Full Stack Engineer", id: "Full Stack Engineer" },
    details: {
      en: "Freelance · Hybrid · Special Region of Yogyakarta, Indonesia",
      id: "Pekerja lepas · Gabungan · Daerah Istimewa Yogyakarta, Indonesia",
    },
    period: { en: "Dec 2025 — Present", id: "Des 2025 — Sekarang" },
    highlights: {
      en: [
        "Building MyRingNet, a full-stack ISP operations platform for customers, companies and partners, service packages, billing, payments, finance, documents, support tickets, and operational reporting.",
        "Implementing ISP infrastructure modules for POP locations, Radius NAS and routers, authentication profiles, user sessions, histories, daily usage analytics, maps, dashboards, and notifications.",
        "Developing Ringnet Invoice Management with invoice lifecycle and payment tracking, proof-of-transfer uploads, dynamic bank/e-wallet/QRIS methods, finance records, customer support chat tracking, and multi-role staff access.",
        "Automating invoice numbering and generating previews, PDF exports, QR codes, paid stamps and WhatsApp billing messages.",
        "Building modular REST APIs with JWT authentication, role-based access, validation, file uploads and structured request logging.",
        "Supporting production delivery using Docker, PM2, PostgreSQL migrations, GitHub Actions CI/CD, and VPS deployments and health checks.",
      ],
      id: [
        "Mengembangkan MyRingNet, platform operasional ISP full-stack untuk pelanggan, perusahaan dan mitra, paket layanan, billing, pembayaran, keuangan, dokumen, support ticket, serta laporan operasional.",
        "Membangun modul infrastruktur ISP untuk lokasi POP, Radius NAS dan router, profil autentikasi, sesi pengguna, riwayat, analytics penggunaan harian, peta, dashboard, dan notifikasi.",
        "Mengembangkan Ringnet Invoice Management dengan lifecycle invoice dan pembayaran, unggah bukti transfer, metode bank/e-wallet/QRIS dinamis, pencatatan keuangan, support chat tracking, dan akses staf multi-role.",
        "Mengotomatiskan penomoran tagihan serta membuat pratinjau, ekspor PDF, kode QR, stempel lunas, dan pesan tagihan untuk WhatsApp.",
        "Membangun REST API modular dengan autentikasi JWT, hak akses berbasis peran, validasi, unggahan berkas, dan pencatatan permintaan terstruktur.",
        "Mendukung delivery production menggunakan Docker, PM2, migrasi PostgreSQL, GitHub Actions CI/CD, dan deployment VPS serta pemeriksaan kesehatan layanan.",
      ],
    },
    stack: [
      "Next.js/React",
      "Node.js/Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Docker",
    ],
    portfolioTitle: {
      en: "ISP management products",
      id: "Produk manajemen ISP",
    },
    portfolio: [
      {
        name: "MyRingNet · Frontend",
        description: {
          en: "Next.js admin dashboard for end-to-end ISP operations.",
          id: "Admin dashboard Next.js untuk operasional ISP end-to-end.",
        },
        href: "https://github.com/zainalsalamun/my-ringnet-frontend",
      },
      {
        name: "MyRingNet · Backend",
        description: {
          en: "Modular Express, Prisma, and PostgreSQL REST API.",
          id: "REST API modular berbasis Express, Prisma, dan PostgreSQL.",
        },
        href: "https://github.com/zainalsalamun/my-ringnet-backend",
      },
      {
        name: "Ringnet Invoice · Frontend",
        description: {
          en: "Responsive billing dashboard with PDF, QR, and WhatsApp workflows.",
          id: "Dashboard billing responsif dengan alur PDF, QR, dan WhatsApp.",
        },
        href: "https://github.com/zainalsalamun/invoice-web",
      },
      {
        name: "Ringnet Invoice · Backend",
        description: {
          en: "Secure billing, customer, finance, and support REST API.",
          id: "REST API aman untuk billing, pelanggan, keuangan, dan support.",
        },
        href: "https://github.com/zainalsalamun/ringnet-invoice-backend",
      },
    ],
  },
  {
    company: "HAWNAN Tech",
    role: { en: "Mobile Developer", id: "Mobile Developer" },
    details: {
      en: "Freelance · Remote · Sukabumi, West Java, Indonesia",
      id: "Pekerja lepas · Jarak jauh · Sukabumi, Jawa Barat, Indonesia",
    },
    period: { en: "May 2026 — Oct 2026", id: "Mei 2026 — Okt 2026" },
    highlights: {
      en: [
        "Developed the Masjid Sejuta Pemuda Phase 3 mobile application as a Flutter developer.",
        "Engineered MSPay/Xendit payment flows for donations and infaq, Event and Kajian registration, wallet top-ups, and Coffee Bar/POS checkout.",
        "Built payment-channel selection, QRIS, Virtual Account and manual-transfer handling, expiry countdowns, status recovery, and unified transaction history.",
        "Delivered the Exam and Certification modules end-to-end, including automatic digital certificate generation and download.",
        "Extended the Jamaah Subscription system with family packages and the supporting user flows.",
        "Designed the light/dark theme foundation and redesigned the home page, navigation, and critical components with glassmorphism.",
      ],
      id: [
        "Mengembangkan aplikasi Masjid Sejuta Pemuda Fase 3 sebagai Flutter developer.",
        "Membangun flow pembayaran MSPay/Xendit untuk donasi dan infaq, registrasi Event dan Kajian, top-up wallet, serta checkout Coffee Bar/POS.",
        "Mengembangkan pemilihan channel pembayaran, QRIS, Virtual Account dan transfer manual, countdown kedaluwarsa, status recovery, serta riwayat transaksi terpadu.",
        "Mengembangkan Modul Ujian dan Sertifikasi secara end-to-end, termasuk pembuatan dan pengunduhan sertifikat digital otomatis.",
        "Mengembangkan sistem Jemaah Subscription dengan paket keluarga beserta alur pengguna pendukungnya.",
        "Merancang fondasi light/dark theme serta melakukan redesign halaman utama, navigasi, dan komponen penting dengan glassmorphism.",
      ],
    },
    stack: [
      "Flutter",
      "Dart",
      "BLoC/Cubit",
      "MSPay/Xendit",
      "ObjectBox",
      "Freezed",
      "GetIt/Injectable",
      "Dio",
    ],
    portfolioTitle: {
      en: "Published Masjid Sejuta Pemuda application",
      id: "Aplikasi Masjid Sejuta Pemuda yang telah diterbitkan",
    },
    portfolio: [
      {
        name: "Masjid Sejuta Pemuda · Android",
        description: {
          en: "Islamic community application with integrated payments, donations, subscriptions, exams, and certification.",
          id: "Aplikasi komunitas Islam dengan pembayaran, donasi, subscription, ujian, dan sertifikasi terintegrasi.",
        },
        href: "https://play.google.com/store/apps/details?id=com.hawnan.msp",
      },
      {
        name: "Masjid Sejuta Pemuda · iOS",
        description: {
          en: "The iOS release of the Masjid Sejuta Pemuda mobile experience.",
          id: "Versi iOS dari pengalaman mobile Masjid Sejuta Pemuda.",
        },
        href: "https://apps.apple.com/id/app/masjid-sejuta-pemuda/id6777368076?l=id",
      },
    ],
  },
  {
    company: "Binar Academy",
    role: { en: "Mobile Developer", id: "Mobile Developer" },
    details: {
      en: "Contract · Hybrid · Greater Jakarta, Indonesia",
      id: "Kontrak · Gabungan · Jakarta Raya, Indonesia",
    },
    period: { en: "Apr 2021 — Dec 2024", id: "Apr 2021 — Des 2024" },
    highlights: {
      en: [
        "Developed Flutter applications for Android and iOS while collaborating with UI/UX and backend teams.",
        "Built Yokke Biz Lite, a point-of-sale product with GetX, Dio, OTP, bank transfer, and QRIS payment integrations.",
        "Developed OCBC Nyala Bisnis Merchant with Firebase, OneSignal, static QRIS generation via PTEN, build flavors, and MVVM architecture.",
        "Implemented new and change requests, API integrations, performance improvements, and ongoing bug resolution.",
        "Supported SIT/UAT, TestFlight, Firebase Distribution, and multi-environment release processes.",
      ],
      id: [
        "Mengembangkan aplikasi Flutter Android dan iOS bersama tim UI/UX dan backend.",
        "Membangun Yokke Biz Lite, produk point-of-sale dengan GetX, Dio, OTP, transfer bank, dan integrasi pembayaran QRIS.",
        "Mengembangkan OCBC Nyala Bisnis Merchant dengan Firebase, OneSignal, QRIS statis melalui PTEN, build flavor, dan arsitektur MVVM.",
        "Mengerjakan new/change request, integrasi API, peningkatan performa, dan penyelesaian bug berkelanjutan.",
        "Mendukung proses SIT/UAT, TestFlight, Firebase Distribution, dan rilis multi-environment.",
      ],
    },
    stack: ["Flutter", "GetX", "Provider", "Dio", "Firebase", "QRIS", "MVVM"],
  },
  {
    company: "Binar Academy",
    role: { en: "Student Fullstack Web Development", id: "Student Fullstack Web Development" },
    details: {
      en: "Internship · Remote · Greater Jakarta, Indonesia",
      id: "Magang · Jarak jauh · Jakarta Raya, Indonesia",
    },
    period: { en: "Nov 2023 — May 2024", id: "Nov 2023 — Mei 2024" },
    highlights: {
      en: [
        "Built React interfaces with hooks and Context, and developed REST APIs using Express, PostgreSQL and Knex migrations.",
        "Led the final project team and practiced authentication, frontend and backend testing, API documentation and VPS deployment.",
      ],
      id: [
        "Membangun antarmuka React dengan hooks dan Context serta REST API menggunakan Express, PostgreSQL, dan migrasi Knex.",
        "Memimpin tim proyek akhir serta mempelajari autentikasi, pengujian frontend dan backend, dokumentasi API, dan deployment ke VPS.",
      ],
    },
    stack: ["JavaScript", "React", "Node.js", "Express", "Knex", "PostgreSQL"],
  },
  {
    company: "Binar Academy",
    role: { en: "Student Product Management", id: "Student Product Management" },
    details: {
      en: "Internship · Remote · Greater Jakarta, Indonesia",
      id: "Magang · Jarak jauh · Jakarta Raya, Indonesia",
    },
    period: { en: "Oct 2022 — Mar 2023", id: "Okt 2022 — Mar 2023" },
    highlights: {
      en: [
        "Researched user needs, mapped customer journeys and defined an MVP and measurable objectives.",
        "Worked with the UI/UX team on the Flash Coffee redesign, creating product requirements, wireframes and workflows.",
      ],
      id: [
        "Meneliti kebutuhan pengguna, memetakan perjalanan pelanggan, serta merumuskan MVP dan sasaran terukur.",
        "Berkolaborasi dengan tim UI/UX dalam perancangan ulang Flash Coffee dengan menyusun kebutuhan produk, wireframe, dan alur pengguna.",
      ],
    },
    stack: ["Product Research", "OKR", "MVP", "PRD"],
  },
  {
    company: "Jutive Group",
    role: { en: "Flutter Developer", id: "Flutter Developer" },
    details: {
      en: "Freelance · Remote · Singapore",
      id: "Pekerja lepas · Jarak jauh · Singapura",
    },
    period: { en: "Nov 2023 — Apr 2024", id: "Nov 2023 — Apr 2024" },
    highlights: {
      en: [
        "Converted comprehensive UI/UX designs into a production-ready Flutter HR application.",
        "Implemented geolocation attendance, face detection, and Face ID authentication for secure employee check-ins.",
        "Delivered payslip management, reimbursement, leave requests, and timesheet submission workflows.",
        "Integrated GetX, Dio, Get Storage, Geolocator, Camera, Shared Preferences, and Image Picker.",
      ],
      id: [
        "Menerjemahkan desain UI/UX yang komprehensif menjadi aplikasi HR Flutter siap produksi.",
        "Mengimplementasikan absensi berbasis lokasi, face detection, dan autentikasi Face ID untuk check-in karyawan.",
        "Membangun pengelolaan slip gaji, reimbursement, pengajuan cuti, dan pengiriman timesheet.",
        "Mengintegrasikan GetX, Dio, Get Storage, Geolocator, Camera, Shared Preferences, dan Image Picker.",
      ],
    },
    stack: ["Flutter", "GetX", "Dio", "Geolocation", "Camera"],
    portfolioTitle: {
      en: "Published HR application",
      id: "Aplikasi HR yang telah diterbitkan",
    },
    portfolio: [
      {
        name: "EZYHRM · Android",
        description: {
          en: "A mobile HRMS for workforce management, attendance, leave, reimbursement, payslips, and timesheets.",
          id: "HRMS mobile untuk tenaga kerja, absensi, cuti, reimbursement, slip gaji, dan timesheet.",
        },
        href: "https://play.google.com/store/apps/details?id=com.ezyhr.ezyhr_mobile_apps",
      },
    ],
  },
  {
    company: "Jago Flutter",
    role: { en: "Product Manager", id: "Product Manager" },
    details: {
      en: "Internship · Remote · Special Region of Yogyakarta, Indonesia",
      id: "Magang · Jarak jauh · Daerah Istimewa Yogyakarta, Indonesia",
    },
    period: { en: "Sep 2023 — Oct 2023", id: "Sep 2023 — Okt 2023" },
    highlights: {
      en: [
        "Defined requirements and planned the timeline for a mobile showroom catalogue.",
        "Reviewed sprint plans weekly with developers and presented the final project.",
      ],
      id: [
        "Menyusun dokumen kebutuhan produk dan jadwal pengembangan aplikasi katalog showroom.",
        "Meninjau rencana sprint setiap minggu bersama tim pengembang dan mempresentasikan proyek akhir.",
      ],
    },
    stack: ["Product Management", "PRD", "Sprint Planning"],
  },
  {
    company: "Buana Varia Komputama",
    role: { en: "Android Developer", id: "Android Developer" },
    details: {
      en: "Full-time · South Jakarta, Indonesia",
      id: "Purnawaktu · Jakarta Selatan, Indonesia",
    },
    period: { en: "Nov 2016 — Apr 2021", id: "Nov 2016 — Apr 2021" },
    highlights: {
      en: [
        "Focused on designing, building, releasing, and maintaining native Android hospital reservation applications.",
        "As the sole Android developer, managed releases across development, staging, and production environments.",
        "Built hospital reservation flows, doctor schedules, reservation history, room availability, and patient medical information.",
        "Integrated external APIs and data sources while continuously improving reliability, performance, and maintainability.",
        "Collaborated with cross-functional teams, wrote unit tests, resolved production issues, and adopted new Android technologies.",
      ],
      id: [
        "Berfokus merancang, membangun, merilis, dan memelihara aplikasi reservasi rumah sakit berbasis Android native.",
        "Sebagai satu-satunya developer Android, mengelola rilis di lingkungan pengembangan, staging, dan produksi.",
        "Membangun reservasi rumah sakit, jadwal dokter, riwayat reservasi, ketersediaan kamar, dan informasi medis pasien.",
        "Mengintegrasikan API dan sumber data eksternal sekaligus meningkatkan stabilitas, performa, dan maintainability.",
        "Berkolaborasi dengan tim lintas fungsi, menulis unit test, menyelesaikan masalah production, dan mengadopsi teknologi Android terbaru.",
      ],
    },
    stack: ["Android", "Java", "REST API", "Healthcare"],
    portfolioTitle: {
      en: "Hospital reservation portfolio",
      id: "Portofolio aplikasi reservasi rumah sakit",
    },
    portfolio: [
      {
        name: "Palma RSUD Kota Bogor",
        description: {
          en: "Hospital reservations, doctor schedules, visit history, and patient medical information.",
          id: "Reservasi rumah sakit, jadwal dokter, riwayat kunjungan, dan informasi medis pasien.",
        },
        href: "https://play.google.com/store/apps/dev?id=5296606901092369555",
      },
      ...hospitalApps,
    ],
  },
];

function ExperienceTimeline() {
  const { language, t } = useLanguage();
  const [preview, setPreview] = React.useState(null);

  return (
    <section className="experience-section" aria-labelledby="experience-title">
      <header className="experience-header">
        <span className="section-eyebrow">{t("experience.eyebrow")}</span>
        <h2 id="experience-title">{t("experience.title")}</h2>
        <p>{t("experience.subtitle")}</p>
      </header>

      <div className="experience-timeline">
        {experiences.map((experience, index) => (
          <div className="experience-item" key={`${experience.company}-${experience.period.en}`}>
            <div className="experience-rail" aria-hidden="true">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <article className="experience-card">
              <div className="experience-card-header">
                <div>
                  <h3>{experience.company}</h3>
                  <p>{experience.role[language]}</p>
                  <small>{experience.details[language]}</small>
                </div>
                <time>{experience.period[language]}</time>
              </div>

              <ul>
                {experience.highlights[language].map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <div className="experience-stack">
                {experience.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              {experience.portfolio && (
                <div className="experience-portfolio">
                  <div className="experience-portfolio-heading">
                    <strong>
                      {experience.portfolioTitle?.[language] ||
                        t("experience.publishedApps")}
                    </strong>
                  </div>

                  <div
                    className={`experience-app-grid${
                      experience.portfolio.length === 1
                        ? " experience-app-grid-single"
                        : experience.portfolio.length === 2
                        ? " experience-app-grid-double"
                        : ""
                    }`}
                  >
                    {experience.portfolio.map((app) => (
                      <div className="experience-app" key={app.name}>
                        {app.screenshot && (
                          <button
                            type="button"
                            className="experience-thumbnail"
                            aria-label={`${language === "id" ? "Perbesar tampilan" : "Preview"} ${app.name}`}
                            onClick={() => setPreview(app)}
                          >
                            <img loading="lazy" src={app.screenshot} alt="" width="400" height="896" />
                          </button>
                        )}
                        <a
                          href={app.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            <strong>{app.name}</strong>
                            <small>{app.description[language]}</small>
                          </span>
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
      <Modal show={!!preview} onHide={() => setPreview(null)} centered size="sm" aria-labelledby="app-preview-title">
        <Modal.Header closeButton>
          <Modal.Title as="h4" id="app-preview-title" className="fs-6">{preview?.name}</Modal.Title>
        </Modal.Header>
        {preview && <Modal.Body className="text-center">
          <img className="experience-preview" src={preview.screenshot} alt={preview.name} />
          <a href={preview.href} target="_blank" rel="noopener noreferrer">Google Play <FiArrowUpRight /></a>
        </Modal.Body>}
      </Modal>
    </section>
  );
}

export default ExperienceTimeline;
