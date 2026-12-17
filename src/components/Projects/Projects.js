import React, { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import PageIntro from "../PageIntro";
import pos from "../../Assets/Projects/pos/pos1.jpeg";
import ezyhr from "../../Assets/Projects/ezyhr/ezyhr1.jpeg";
import puskesmasbgr from "../../Assets/Projects/puskesmasbogor/puskesmasbogor2.jpeg";
import catatanapps from "../../Assets/Projects/etc/catatanapps.jpeg";
import firebasechat from "../../Assets/Projects/etc/firebasechat.jpeg";
import movieapp from "../../Assets/Projects/etc/movieapp.jpeg";
import todoapp from "../../Assets/Projects/etc/todoapp.jpeg";
import movieapp2 from "../../Assets/Projects/etc/movieapp2.jpeg";
import ekatalog from "../../Assets/Projects/etc/ekatalogshowroom.jpeg";
import revampflashcoffe from "../../Assets/Projects/etc/revampflashcoffe.jpeg";
import ikea from "../../Assets/Projects/etc/ikea.jpeg";
import { useLanguage } from "../../context/LanguageContext";
import HospitalGallery from "./HospitalGallery";
import Showcase from "./Showcase";

const flutterSource = "https://github.com/zainalsalamun/flutter_project_clone/tree/master/lib/page_menu";

export const projects = [
  {
    slug: "msp",
    title: "Masjid Sejuta Pemuda · Phase 3",
    en: "I integrated MSPay and Xendit for donations, events and wallet top-ups. Users can check interrupted payments, manage family plans and download exam certificates.",
    id: "Saya mengintegrasikan MSPay dan Xendit untuk donasi, acara, dan isi saldo. Pengguna bisa mengecek pembayaran yang terputus, mengelola paket keluarga, dan mengunduh sertifikat ujian.",
    tech: "Flutter • BLoC/Cubit • MSPay/Xendit • ObjectBox • Freezed",
    sourceLabel: "HAWNAN Tech",
    demoLabel: "Android",
    demoLink: "https://play.google.com/store/apps/details?id=com.hawnan.msp",
    iosLink:
      "https://apps.apple.com/id/app/masjid-sejuta-pemuda/id6777368076?l=id",
  },
  {
    slug: "yokke",
    title: "IMS Mobile Application",
    en: "A production Flutter application for field operations at Yokke, covering EDC monitoring, preventive and corrective maintenance work orders, GPS-stamped photo uploads, stock opname, validation flows, and offline data synchronization.",
    id: "Aplikasi Flutter untuk operasional lapangan di Yokke yang mencakup monitoring EDC, work order preventive dan corrective maintenance, unggah foto dengan GPS, stock opname, alur validasi, serta sinkronisasi data offline.",
    tech: "Flutter • Clean Architecture • Offline-first • GPS",
    sourceLabel: "Yokke",
    demoLabel: "LinkedIn",
    demoLink: "https://www.linkedin.com/in/zainal-salamun-660a9598/",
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
    screens: [
      { en: "Balance overview", id: "Ringkasan saldo", src: "/screens/monimate/dashboard_light.webp" },
      { en: "Add a transaction", id: "Tambah transaksi", src: "/screens/monimate/add_light.webp" },
      { en: "Spending statistics", id: "Statistik pengeluaran", src: "/screens/monimate/stats_dark.webp" },
      { en: "Settings and backup", id: "Pengaturan dan pencadangan", src: "/screens/monimate/settings_light.webp" },
    ],
  },
  {
    title: "CV Craft AI",
    en: "An AI-powered CV builder featuring CV parsing, job-description match analysis, AI-assisted summaries and bullet rewrites, nine customizable templates, real-time preview, authentication, and PDF export.",
    id: "CV builder berbasis AI dengan parsing CV, analisis kecocokan job description, pembuatan ringkasan dan penulisan ulang bullet, sembilan template, preview real-time, autentikasi, dan ekspor PDF.",
    tech: "React • TypeScript • Supabase • Gemini • Tailwind",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/cv-craft-ai",
    demoLink: "https://cv-craft-ai-ten.vercel.app",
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
  },
  {
    title: "Mobile Sekolah",
    en: "A modular Flutter school application for students and teachers with role-specific dashboards, attendance, grades, schedules, announcements, reusable components, and GetX dependency injection.",
    id: "Aplikasi sekolah modular berbasis Flutter untuk siswa dan guru dengan dashboard sesuai role, absensi, nilai, jadwal, pengumuman, komponen reusable, dan dependency injection GetX.",
    tech: "Flutter • GetX • Modular Architecture",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/mobile_sekolah_apps",
  },
  {
    title: "Taman Kata Ajaib",
    en: "A learning game for children aged 3–8 with reading, letter writing and early arithmetic activities.",
    id: "Permainan untuk anak usia 3–8 tahun dengan latihan membaca, menulis huruf, dan berhitung.",
    tech: "Flutter • Dart",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/taman_kata_ajaib_flutter"
  },
  {
    title: "Naltech Attendance",
    en: "Employees record attendance on mobile. Administrators manage attendance records through a web dashboard backed by a Laravel API.",
    id: "Karyawan mencatat kehadiran lewat ponsel. Admin mengelola data absensi lewat dasbor web yang terhubung ke API Laravel.",
    tech: "Flutter • Laravel",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/naltech-attendance"
  },
  {
    title: "Bank J-NAL · Mobile & Merchant",
    en: "A banking learning project pairing a customer app with a cashier app. Merchants can generate QRIS codes for a specific amount and hear payment alerts.",
    id: "Proyek pembelajaran perbankan dengan aplikasi nasabah dan kasir. Merchant dapat membuat kode QRIS sesuai nominal dan menerima notifikasi suara saat pembayaran masuk.",
    tech: "Flutter • BLoC • QRIS",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/bank_j-nal_app",
    ghLabel: "Mobile",
    secondaryGhLink: "https://github.com/zainalsalamun/bank_jnal_merchant_app",
    secondaryGhLabel: "Merchant"
  },
  {
    title: "Bank J-NAL · Admin & API",
    en: "A dashboard for monitoring transactions and managing customers and merchants, paired with an API for savings pockets, cards and QRIS payments.",
    id: "Dasbor untuk memantau transaksi dan mengelola nasabah serta merchant, dilengkapi API untuk kantong tabungan, kartu, dan pembayaran QRIS.",
    tech: "Next.js • Express • Prisma • PostgreSQL",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/bank_jnal_admin_web",
    ghLabel: "Admin Web",
    secondaryGhLink: "https://github.com/zainalsalamun/bank_jnal_backend",
    secondaryGhLabel: "API"
  },
  {
    title: "Airplane · Flight Booking UI",
    en: "A Flutter booking prototype that takes travelers from browsing destinations to picking a seat, reviewing the fare and confirming a booking.",
    id: "Prototipe pemesanan penerbangan untuk menjelajahi destinasi, memilih kursi, memeriksa biaya, dan mengonfirmasi pemesanan.",
    tech: "Flutter • Dart",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/airplane-project-ui-flutter",
    screens: [
      {
        en: "Destinations",
        id: "Destinasi",
        src: "/screens/flutter/flight-4.webp"
      },
      {
        en: "Trip details",
        id: "Detail perjalanan",
        src: "/screens/flutter/flight-5.webp"
      },
      {
        en: "Seat selection",
        id: "Pemilihan kursi",
        src: "/screens/flutter/flight-6.webp"
      },
      {
        en: "Checkout",
        id: "Pembayaran",
        src: "/screens/flutter/flight-7.webp"
      },
      {
        en: "Booking confirmation",
        id: "Konfirmasi pemesanan",
        src: "/screens/flutter/flight-8.webp"
      }
    ]
  },
  {
    title: "Fitaru Mobile",
    en: "An early fitness app project with planned tracking for meals, exercise, weight and water intake.",
    id: "Proyek awal aplikasi kebugaran dengan rencana pencatatan makanan, olahraga, berat badan, dan konsumsi air.",
    tech: "Flutter • Dart",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/fitaru-mobile"
  },
  {
    title: "Tianyu mPOS Plugin",
    en: "An unofficial Flutter plugin for connecting to Tianyu mobile payment terminals and handling card reader events.",
    id: "Plugin Flutter tidak resmi untuk menghubungkan aplikasi ke terminal pembayaran Tianyu dan menangani proses pembacaan kartu.",
    tech: "Flutter • Dart • mPOS",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_tianyu_plugin"
  },
  {
    title: "Flutter Learning Hub",
    en: "An interactive learning platform with guided study tracks, a widget lab and progress tracking through experience points.",
    id: "Platform belajar interaktif dengan jalur belajar terstruktur, lab widget, dan poin pengalaman untuk melacak kemajuan.",
    tech: "Flutter • Dart",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_learning_hub"
  },
  {
    title: "Belajar Flutter",
    en: "Practical lessons that progress from basic layouts to state management and separating application logic from views with MVC.",
    id: "Latihan bertahap dari tata letak dasar dan pengelolaan state hingga pemisahan logika aplikasi dari tampilan dengan MVC.",
    tech: "Flutter • State Management • MVC",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/belajar_flutter"
  },
  {
    title: "Belajar Dart Dasar",
    en: "A command-line project for practicing Dart fundamentals outside a Flutter interface.",
    id: "Proyek baris perintah untuk berlatih dasar pemrograman Dart tanpa antarmuka Flutter.",
    tech: "Dart • CLI",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/-belajar-dart-dasar"
  },
  {
    title: "Flutter UI Clone Showcase",
    en: "A curated Flutter showcase containing more than twenty mobile UI explorations inspired by products such as Bibit, Gojek, Livin, OVO, ShopeePay, Pintu, Traveloka, Talenta, TIX ID, and other original concepts.",
    id: "Showcase Flutter berisi lebih dari dua puluh eksplorasi UI mobile yang terinspirasi dari Bibit, Gojek, Livin, OVO, ShopeePay, Pintu, Traveloka, Talenta, TIX ID, dan berbagai konsep original.",
    tech: "Flutter • Dart • UI Engineering",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_project_clone",
    screens: [
      ["gojek_home", "Gojek"],
      ["aura_wallet", "Aura Wallet"],
      ["brewez_coffee", "Brewez Coffee"],
      ["bibit_home", "Bibit"],
      ["livin_home", "Livin’ by Mandiri"],
      ["ovo_home", "OVO"],
      ["shoppe_home", "ShopeePay"],
      ["pintu_home", "Pintu"],
      ["traveloka_home", "Traveloka"],
      ["glossy_music", "Glossy Music"],
      ["glossy_shop", "Glossy Shop"],
      ["habit_tracker", "Habit Tracker"],
      ["inventory_app", "Inventory App"],
      ["notification_center", "Notification Center", "Pusat notifikasi"],
      ["nova_ai", "Nova AI"],
      ["shark_fit", "Shark Fit"],
      ["task_manager", "Task Manager"],
      ["tix_id", "TIX ID"],
      ["zenith_task", "Zenith Task"],
      ["all_demo", "Demo menu", "Menu demo"],
    ].map(([file, en, id = en]) => ({ en, id, src: `/screens/flutter/${file}.webp` })),
  },
  {
    title: "Lumina Smart Home",
    en: "A smart home UI concept with room controls, energy charts and quick commands for lights, air conditioning and other devices.",
    id: "Konsep UI rumah pintar untuk mengatur perangkat per ruangan, memantau konsumsi listrik, dan menjalankan perintah cepat untuk lampu dan AC.",
    tech: "Flutter • Dart • Smart Home",
    sourceLabel: "UI Concept",
    ghLink: flutterSource + "/lumina_home",
    screens: [
      { en: "Room controls", id: "Kontrol ruangan", src: "/screens/flutter/home.webp" },
      { en: "Energy usage", id: "Konsumsi listrik", src: "/screens/flutter/stats.webp" },
      { en: "Voice commands", id: "Perintah suara", src: "/screens/flutter/voice.webp" },
      { en: "Lumina dashboard", id: "Dasbor Lumina", src: "/screens/flutter/lumina_home.webp" },
    ],
  },
  {
    title: "Absensi · Talenta UI",
    en: "An attendance UI study covering shift schedules, clock-in and clock-out actions, and a monthly log of working hours and late arrivals.",
    id: "Eksplorasi UI absensi untuk melihat jadwal kerja, mencatat jam masuk dan pulang, serta meninjau riwayat kehadiran dan keterlambatan bulanan.",
    tech: "Flutter • Dart • HR",
    sourceLabel: "UI Concept",
    ghLink: flutterSource + "/talenta",
    screens: [
      { en: "Talenta dashboard", id: "Dasbor Talenta", src: "/screens/flutter/talenta.webp" },
      { en: "Clock in and out", id: "Absen masuk dan pulang", src: "/screens/flutter/live.webp" },
      { en: "Attendance log", id: "Riwayat kehadiran", src: "/screens/flutter/logs.webp" },
    ],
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
    screens: [
      { en: "Home", id: "Beranda", src: "/screens/flutter/kai.webp" },
      { en: "Intercity routes", id: "Kereta antarkota", src: "/screens/flutter/route.webp" },
      { en: "Train search", id: "Pencarian kereta", src: "/screens/flutter/trains.webp" },
      { en: "Seat selection", id: "Pemilihan kursi", src: "/screens/flutter/seats.webp" },
    ],
  },
  {
    title: "Device Diagnostics",
    en: "Inspect display resolution, refresh rates and available hardware sensors in Flutter. The previews use sample device data.",
    id: "Pemeriksaan resolusi layar, refresh rate, dan ketersediaan sensor perangkat dengan Flutter. Pratinjau menggunakan data contoh.",
    tech: "Flutter • BLoC • Sensors",
    sourceLabel: "Developer Tools",
    ghLink: flutterSource + "/device_diagnostics",
    screens: [
      { en: "Display specifications", id: "Spesifikasi layar", src: "/screens/flutter/display.webp" },
      { en: "Sensor checklist", id: "Daftar sensor", src: "/screens/flutter/sensors.webp" },
    ],
  },
  {
    title: "Flutter Basic Widgets",
    en: "A searchable widget catalogue with live examples. Adjust sizes, colors and positioning, then compare the result with the Dart source code.",
    id: "Katalog widget dengan pencarian dan contoh interaktif. Ubah ukuran, warna, dan posisi, lalu bandingkan hasilnya dengan kode Dart.",
    tech: "Flutter • Dart • Material",
    sourceLabel: "Flutter Learning Hub",
    ghLink: flutterSource + "/flutter_learning_hub/basics",
    screens: [
      { en: "Widget catalogue", id: "Katalog widget", src: "/screens/flutter/basics.webp" },
      { en: "Container playground", id: "Eksperimen Container", src: "/screens/flutter/example.webp" },
      { en: "Stack and Positioned", id: "Stack dan Positioned", src: "/screens/flutter/stack.webp" },
    ],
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
  },
  {
    title: "Flutter Product CRUD",
    en: "A Flutter product-management application demonstrating MVC separation, Provider state management, Dio networking and interceptors, persistent authentication, and complete CRUD integration with a Laravel API.",
    id: "Aplikasi pengelolaan produk Flutter yang mendemonstrasikan pola MVC, state management Provider, networking dan interceptor Dio, autentikasi persisten, serta integrasi CRUD lengkap dengan Laravel API.",
    tech: "Flutter • Provider • Dio • MVC • Laravel",
    sourceLabel: "GitHub",
    ghLink: "https://github.com/zainalsalamun/flutter_dio_provider",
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
    tech: "Flutter • Dart",
    screens: [
      {
        en: "Banking dashboard",
        id: "Dasbor bank",
        src: "/screens/flutter/salamu-home1.webp"
      },
      {
        en: "Transactions",
        id: "Transaksi",
        src: "/screens/flutter/salamu-home2.webp"
      },
      {
        en: "Welcome",
        id: "Perkenalan",
        src: "/screens/flutter/salamu-onboarding1.webp"
      }
    ],
    en: "A Flutter banking interface exploration focused on translating a modern financial product design into reusable mobile components.",
    id: "Eksplorasi antarmuka perbankan berbasis Flutter yang berfokus pada penerjemahan desain produk finansial modern menjadi komponen mobile reusable.",
    ghLink: "https://github.com/zainalsalamun/bank_salamu_master",
  },
  {
    title: "Shoes · Flutter E-commerce",
    tech: "Flutter • Provider",
    screens: [
      {
        en: "Storefront",
        id: "Beranda toko",
        src: "/screens/flutter/shoes-1.webp"
      },
      {
        en: "Product details",
        id: "Detail produk",
        src: "/screens/flutter/shoes-3.webp"
      },
      {
        en: "Store chat",
        id: "Obrolan toko",
        src: "/screens/flutter/shoes-5.webp"
      },
      {
        en: "Favorites",
        id: "Favorit",
        src: "/screens/flutter/shoes-9.webp"
      }
    ],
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
    en: "A Binar Academy redesign case study with a UI/UX team, alongside a Flutter prototype covering onboarding, the drinks menu, promotions and rewards missions.",
    id: "Studi kasus desain ulang bersama tim UI/UX Binar Academy dan prototipe Flutter yang mencakup pengenalan aplikasi, menu minuman, promo, dan misi berhadiah.",
    tech: "Flutter • Dart",
    ghLink: "https://github.com/zainalsalamun/flutter_flash_coffe",
    demoLabel: "Behance",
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
  const id = language === "id";
  const [query, setQuery] = useState("");
  const matches = projects.filter(item =>
    [item.title, item.sourceLabel, item.tech, item[language]].join(" ").toLowerCase()
      .includes(query.trim().toLowerCase())
  );
  const illustrated = item => Boolean(item.imgPath || item.slug || item.screens);
  const groups = [matches.filter(illustrated), matches.filter(item => !illustrated(item))];
  const searchLabel = id ? "Cari proyek atau teknologi" : "Search projects or technologies";

  return (
    <Container fluid className="project-section">
      <PageIntro page="projects" />
      <Container>
        <HospitalGallery />
        <Showcase />
        <div className="work-header" id="apps">
          <h2 className="project-heading">Mobile &amp; Web <sup aria-live="polite">{matches.length}</sup></h2>
          <label className="work-search">
            <FiSearch aria-hidden="true"/>
            <input value={query} placeholder={searchLabel} aria-label={searchLabel}
              onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        {query && <button type="button" className="clear-search" onClick={() => setQuery("")}>
          <FiX aria-hidden="true"/> {id ? "Hapus pencarian" : "Clear search"}
        </button>}
        {!matches.length && <p role="status">{id ? "Proyek tidak ditemukan." : "No projects found."}</p>}
        {groups.map((items, index) => items.length > 0 && (
          <div key={index} className={index ? "work-index" : "work-gallery"}>
            {index === 1 && groups[0].length > 0 && <h3>{id ? "Proyek lainnya" : "More projects"}</h3>}
            {items.map(project => (
              <article className="project-card" key={project.title}>
                <ProjectCard
                  {...project}
                  imgPath={project.slug ? `/screens/${project.slug}.webp` : project.imgPath}
                  description={project[language]}
                />
              </article>
            ))}
          </div>
        ))}
      </Container>
    </Container>
  );
}

export default Projects;
