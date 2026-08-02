import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

const experiences = [
  {
    company: "HAWNAN Tech",
    role: {
      en: "Mobile Developer · Part-time, Remote",
      id: "Mobile Developer · Paruh waktu, Remote",
    },
    period: { en: "May 2026 — Present", id: "Mei 2026 — Sekarang" },
    highlights: {
      en: [
        "Developing the Masjid Sejuta Pemuda Phase 3 mobile application as a Flutter developer.",
        "Delivering the Exam and Certification modules end-to-end, including automatic digital certificate generation and download.",
        "Extending the Jamaah Subscription system with family packages and the supporting user flows.",
        "Designing the light/dark theme foundation and redesigning the home page, navigation, and critical components with glassmorphism.",
      ],
      id: [
        "Mengembangkan aplikasi Masjid Sejuta Pemuda Fase 3 sebagai Flutter developer.",
        "Mengembangkan Modul Ujian dan Sertifikasi secara end-to-end, termasuk pembuatan dan pengunduhan sertifikat digital otomatis.",
        "Mengembangkan sistem Jemaah Subscription dengan paket keluarga beserta alur pengguna pendukungnya.",
        "Merancang fondasi light/dark theme serta melakukan redesign halaman utama, navigasi, dan komponen penting dengan glassmorphism.",
      ],
    },
    stack: ["Flutter", "BLoC/Cubit", "ObjectBox", "Freezed", "Dio"],
  },
  {
    company: "Yokke",
    role: {
      en: "Assistant Manager · Mobile Developer",
      id: "Assistant Manager · Mobile Developer",
    },
    period: { en: "Dec 2024 — Present", id: "Des 2024 — Sekarang" },
    highlights: {
      en: [
        "Developing and maintaining a Flutter Inventory Management System for Android field operations using clean architecture and scalable state management.",
        "Integrating the application with the IMS backend for real-time and offline-first operational workflows.",
        "Implementing EDC monitoring, including serial number tracking, device status, and condition.",
        "Building preventive and corrective maintenance work orders with assignment, visit, pending, completion, and validation flows.",
        "Delivering GPS-stamped camera uploads, location resolution, stock opname, asset reconciliation, and offline synchronization.",
      ],
      id: [
        "Mengembangkan dan memelihara Inventory Management System Flutter untuk operasional lapangan Android dengan clean architecture dan state management yang skalabel.",
        "Mengintegrasikan aplikasi dengan backend IMS untuk proses operasional real-time dan offline-first.",
        "Membangun monitoring EDC yang mencakup serial number, status perangkat, dan kondisi perangkat.",
        "Mengembangkan work order preventive dan corrective maintenance dengan assignment, status kunjungan, pending, selesai, dan validasi.",
        "Mengimplementasikan unggah foto dengan GPS dan lokasi, stock opname, rekonsiliasi aset, serta sinkronisasi offline.",
      ],
    },
    stack: ["Flutter", "Clean Architecture", "Offline-first", "REST API"],
  },
  {
    company: "Binar Academy",
    role: { en: "Mobile Developer", id: "Mobile Developer" },
    period: { en: "Apr 2021 — Dec 2024", id: "Apr 2021 — Des 2024" },
    highlights: {
      en: [
        "Developed Flutter applications for Android and iOS while collaborating with UI/UX and backend teams.",
        "Built Yokke Biz Lite, a point-of-sale product with GetX, Dio, OTP, bank transfer, and QRIS payment integrations.",
        "Developed OCBC Nyala Bisnis Merchant with Firebase, OneSignal, static QRIS generation, build flavors, and MVVM architecture.",
        "Implemented new and change requests, API integrations, performance improvements, and ongoing bug resolution.",
        "Supported SIT/UAT, TestFlight, Firebase Distribution, and multi-environment release processes.",
      ],
      id: [
        "Mengembangkan aplikasi Flutter Android dan iOS bersama tim UI/UX dan backend.",
        "Membangun Yokke Biz Lite, produk point-of-sale dengan GetX, Dio, OTP, transfer bank, dan integrasi pembayaran QRIS.",
        "Mengembangkan OCBC Nyala Bisnis Merchant dengan Firebase, OneSignal, QRIS statis, build flavor, dan arsitektur MVVM.",
        "Mengerjakan new/change request, integrasi API, peningkatan performa, dan penyelesaian bug berkelanjutan.",
        "Mendukung proses SIT/UAT, TestFlight, Firebase Distribution, dan rilis multi-environment.",
      ],
    },
    stack: ["Flutter", "GetX", "Firebase", "QRIS", "MVVM"],
  },
  {
    company: "Jutive Group",
    role: {
      en: "Freelance Flutter Developer",
      id: "Freelance Flutter Developer",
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
  },
  {
    company: "Buana Varia Komputama",
    role: { en: "Android Developer", id: "Android Developer" },
    period: { en: "Nov 2016 — Apr 2021", id: "Nov 2016 — Apr 2021" },
    highlights: {
      en: [
        "Focused on designing, building, releasing, and maintaining native Android hospital reservation applications.",
        "Managed the complete delivery process across development, staging, and production environments.",
        "Built hospital reservation flows, doctor schedules, reservation history, room availability, and patient medical information.",
        "Integrated external APIs and data sources while continuously improving reliability, performance, and maintainability.",
        "Collaborated with cross-functional teams, performed testing, resolved production issues, and adopted new Android technologies.",
      ],
      id: [
        "Berfokus merancang, membangun, merilis, dan memelihara aplikasi reservasi rumah sakit berbasis Android native.",
        "Mengelola proses delivery lengkap untuk environment development, staging, dan production.",
        "Membangun reservasi rumah sakit, jadwal dokter, riwayat reservasi, ketersediaan kamar, dan informasi medis pasien.",
        "Mengintegrasikan API dan sumber data eksternal sekaligus meningkatkan stabilitas, performa, dan maintainability.",
        "Berkolaborasi dengan tim lintas fungsi, melakukan testing, menyelesaikan masalah production, dan mengadopsi teknologi Android terbaru.",
      ],
    },
    stack: ["Android", "Java", "REST API", "Healthcare"],
    portfolio: [
      {
        name: "Palma RSUD Kota Bogor",
        description: {
          en: "Hospital reservations, doctor schedules, visit history, and patient medical information.",
          id: "Reservasi rumah sakit, jadwal dokter, riwayat kunjungan, dan informasi medis pasien.",
        },
        href: "https://play.google.com/store/apps/dev?id=5296606901092369555",
      },
    ],
  },
];

function ExperienceTimeline() {
  const { language, t } = useLanguage();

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
                    <strong>{t("experience.publishedApps")}</strong>
                  </div>

                  <div
                    className={`experience-app-grid${
                      experience.portfolio.length === 1
                        ? " experience-app-grid-single"
                        : ""
                    }`}
                  >
                    {experience.portfolio.map((app) => (
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={app.name}
                      >
                        <span>
                          <strong>{app.name}</strong>
                          <small>{app.description[language]}</small>
                        </span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceTimeline;
