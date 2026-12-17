import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.certifications": "Certificates",
    "nav.resume": "Resume",
    "nav.github": "GitHub",
    "nav.contact": "Let’s talk",
    "brand.role": "Mobile & web engineer",
    "hero.available": "Available for selected projects",
    "hero.intro": "Hello, I’m Zainal Salamun",
    "hero.title": "I build digital products that feel",
    "hero.emphasis": "fast, useful, and human.",
    "hero.focus": "Focused on",
    "hero.summary":
      "Jakarta-based software engineer with 9+ years of experience turning complex ideas into reliable mobile and web products.",
    "hero.work": "Explore my work",
    "hero.resume": "View résumé",
    "hero.years": "Years building",
    "hero.projects": "Projects shipped",
    "hero.platforms": "Core platforms",
    "hero.engineer": "01 / ENGINEER",
    "home.aboutLabel": "A little about me",
    "home.aboutTitle": "Engineering craft, shaped by",
    "home.aboutEmphasis": "product thinking.",
    "home.aboutBody":
      "I enjoy the space where thoughtful UX meets dependable engineering. My work spans native Android, Flutter, React, and backend services—always with an eye on maintainability, performance, and real user needs.",
    "home.aboutLink": "More about my approach →",
    "home.location": "Based in Jakarta, Indonesia",
    "home.socialLabel": "Elsewhere on the internet",
    "home.socialTitle": "Let’s stay connected.",
    "about.title": "Know Who",
    "about.me": "I Am",
    "about.skills": "Professional Skillset",
    "about.tools": "Tools I Use",
    "about.code": "Contributions",
    "about.github": "View my GitHub profile",
    "about.githubActivity": "Live GitHub activity",
    "about.contributions": "{{count}} contributions in the last year",
    "about.currentFocusLabel": "Current focus",
    "about.currentFocusTitle": "When the signal drops",
    "about.currentFocusBody":
      "At Yokke, technicians can finish a visit without a connection. I built the flow that saves their notes and photos on the device and syncs them when the signal returns.",
    "about.githubSelected": "Selected on GitHub",
    "about.featuredRepos": "Featured repositories",
    "about.featuredReposBody":
      "A closer look at projects that represent my approach to product engineering, architecture, and user experience.",
    "about.openSource": "Open source",
    "about.viewRepository": "View repository",
    "experience.eyebrow": "Professional journey",
    "experience.title": "Work experience",
    "experience.subtitle":
      "From Android hospital reservations in 2016 to field operations at Yokke and full-stack ISP systems at RingNet.",
    "experience.publishedApps": "Hospital reservation portfolio",
    "certifications.eyebrow": "Continuous learning",
    "certifications.title": "Certifications",
    "certifications.subtitle":
      "My training in software development, AI and product management, grouped by year.",
    "certifications.issued": "Issued",
    "certifications.credential": "Credential ID",
    "certifications.credentials": "credentials",
    "certifications.issuers": "issuers",
    "certifications.item": "certificate",
    "certifications.items": "certificates",
    "certifications.summaryLabel": "Certification summary",
    "certifications.viewCredential": "View credential",
    "certifications.viewLinkedIn": "View all on LinkedIn",
    "about.greeting": "Hi, I’m",
    "about.identity": "a mobile developer based in",
    "about.currentPrefix": "I currently work as an",
    "about.currentRole": "Assistant Manager – Mobile Developer at Yokke",
    "about.currentSuffix":
      "where I develop and maintain Flutter applications that support inventory management and field operations. I also freelance as a Full Stack Engineer at RingNet.",
    "about.education":
      "I hold a Bachelor’s degree in Informatics from Universitas Teknologi Digital Indonesia, formerly known as STMIK Akakom.",
    "about.experience":
      "I started with Android apps for hospital reservations. Today I build Flutter apps for field teams at Yokke and work on billing and customer support tools for RingNet.",
    "about.architecture":
      "I use SOLID principles and Clean Architecture to separate interface code from business rules. That makes it easier to test changes, from a new payment method to a background sync job.",
    "about.activities": "Beyond coding, I enjoy:",
    "about.sports": "Futsal, football, and running",
    "about.reading": "Reading books",
    "about.travel": "Travelling",
    "projects.title": "My Recent",
    "projects.emphasis": "Work",
    "projects.subtitle": "Here are a few projects I’ve worked on recently.",
    "projects.eyebrow": "Selected work",
    "projects.source": "Source",
    "projects.demo": "Demo",
    "resume.download": "Download CV",
    "resume.previous": "Previous",
    "resume.next": "Next",
    "resume.page": "Page",
    "resume.of": "of",
    "footer.craft": "Jakarta, Indonesia",
    "github.eyebrow": "GitHub portfolio",
    "github.title": "Code, collaboration &",
    "github.emphasis": "open source.",
    "github.subtitle":
      "Source code for my finance, career and healthcare apps, plus a year of GitHub activity.",
  },
  id: {
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.certifications": "Sertifikat",
    "nav.resume": "Resume",
    "nav.github": "GitHub",
    "nav.contact": "Mari bicara",
    "brand.role": "Engineer mobile & web",
    "hero.available": "Tersedia untuk proyek terpilih",
    "hero.intro": "Halo, saya Zainal Salamun",
    "hero.title": "Saya membangun produk digital yang terasa",
    "hero.emphasis": "cepat, berguna, dan manusiawi.",
    "hero.focus": "Berfokus pada",
    "hero.summary":
      "Software engineer berbasis di Jakarta dengan pengalaman 9+ tahun mengubah ide kompleks menjadi produk mobile dan web yang andal.",
    "hero.work": "Lihat karya saya",
    "hero.resume": "Lihat résumé",
    "hero.years": "Tahun berkarya",
    "hero.projects": "Proyek dirilis",
    "hero.platforms": "Platform utama",
    "hero.engineer": "01 / ENGINEER",
    "home.aboutLabel": "Sedikit tentang saya",
    "home.aboutTitle": "Keahlian engineering, dipadukan dengan",
    "home.aboutEmphasis": "cara berpikir produk.",
    "home.aboutBody":
      "Saya menyukai titik temu antara UX yang matang dan engineering yang andal. Pekerjaan saya mencakup Android native, Flutter, React, dan layanan backend—dengan perhatian pada kemudahan pemeliharaan, performa, dan kebutuhan nyata pengguna.",
    "home.aboutLink": "Selengkapnya tentang pendekatan saya →",
    "home.location": "Berbasis di Jakarta, Indonesia",
    "home.socialLabel": "Temukan saya di internet",
    "home.socialTitle": "Mari tetap terhubung.",
    "about.title": "Kenali Siapa",
    "about.me": "Saya",
    "about.skills": "Keahlian Profesional",
    "about.tools": "Tools yang Saya Gunakan",
    "about.code": "Kontribusi",
    "about.github": "Lihat profil GitHub saya",
    "about.githubActivity": "Aktivitas GitHub otomatis",
    "about.contributions": "{{count}} kontribusi dalam setahun terakhir",
    "about.currentFocusLabel": "Fokus saat ini",
    "about.currentFocusTitle": "Saat sinyal hilang",
    "about.currentFocusBody":
      "Di Yokke, teknisi bisa menyelesaikan kunjungan tanpa koneksi internet. Saya membuat alur yang menyimpan catatan dan foto di perangkat, lalu menyinkronkannya saat sinyal kembali.",
    "about.githubSelected": "Pilihan di GitHub",
    "about.featuredRepos": "Repository unggulan",
    "about.featuredReposBody":
      "Pilihan project yang mewakili pendekatan saya terhadap product engineering, arsitektur, dan pengalaman pengguna.",
    "about.openSource": "Open source",
    "about.viewRepository": "Lihat repository",
    "experience.eyebrow": "Perjalanan profesional",
    "experience.title": "Pengalaman kerja",
    "experience.subtitle":
      "Dari aplikasi reservasi rumah sakit Android pada 2016 hingga operasional lapangan di Yokke dan sistem ISP full-stack di RingNet.",
    "experience.publishedApps": "Portofolio aplikasi reservasi rumah sakit",
    "certifications.eyebrow": "Pembelajaran berkelanjutan",
    "certifications.title": "Sertifikasi",
    "certifications.subtitle":
      "Pelatihan pengembangan perangkat lunak, AI, dan manajemen produk yang saya ikuti, disusun per tahun.",
    "certifications.issued": "Diterbitkan",
    "certifications.credential": "ID kredensial",
    "certifications.credentials": "kredensial",
    "certifications.issuers": "penerbit",
    "certifications.item": "sertifikat",
    "certifications.items": "sertifikat",
    "certifications.summaryLabel": "Ringkasan sertifikasi",
    "certifications.viewCredential": "Lihat kredensial",
    "certifications.viewLinkedIn": "Lihat semua di LinkedIn",
    "about.greeting": "Halo, saya",
    "about.identity": "seorang mobile developer yang berbasis di",
    "about.currentPrefix": "Saat ini saya bekerja sebagai",
    "about.currentRole": "Assistant Manager – Mobile Developer di Yokke",
    "about.currentSuffix":
      "dan mengembangkan serta memelihara aplikasi Flutter untuk mendukung manajemen inventaris dan operasional lapangan. Saya juga bekerja lepas sebagai Full Stack Engineer di RingNet.",
    "about.education":
      "Saya meraih gelar Sarjana Informatika dari Universitas Teknologi Digital Indonesia, sebelumnya dikenal sebagai STMIK Akakom.",
    "about.experience":
      "Saya mulai dari aplikasi reservasi rumah sakit di Android. Sekarang saya membuat aplikasi Flutter untuk tim lapangan Yokke dan mengembangkan sistem tagihan serta layanan pelanggan di RingNet.",
    "about.architecture":
      "Saya memakai prinsip SOLID dan Clean Architecture untuk memisahkan antarmuka dari logika bisnis. Dengan begitu, perubahan seperti metode pembayaran baru atau sinkronisasi data lebih mudah diuji.",
    "about.activities": "Di luar coding, saya menikmati:",
    "about.sports": "Futsal, sepak bola, dan lari",
    "about.reading": "Membaca buku",
    "about.travel": "Bepergian",
    "projects.title": "Karya",
    "projects.emphasis": "Terbaru",
    "projects.subtitle": "Berikut beberapa proyek yang baru-baru ini saya kerjakan.",
    "projects.eyebrow": "Karya pilihan",
    "projects.source": "Kode",
    "projects.demo": "Demo",
    "resume.download": "Unduh CV",
    "resume.previous": "Sebelumnya",
    "resume.next": "Berikutnya",
    "resume.page": "Halaman",
    "resume.of": "dari",
    "footer.craft": "Jakarta, Indonesia",
    "github.eyebrow": "Portofolio GitHub",
    "github.title": "Kode, kolaborasi &",
    "github.emphasis": "open source.",
    "github.subtitle":
      "Kode sumber aplikasi keuangan, karier, dan kesehatan saya, serta aktivitas GitHub setahun terakhir.",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    return savedLanguage === "id" ? "id" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage) => {
    const languageToUse = nextLanguage === "id" ? "id" : "en";
    window.localStorage.setItem("portfolio-language", languageToUse);
    setLanguageState(languageToUse);
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key] || translations.en[key] || key,
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
