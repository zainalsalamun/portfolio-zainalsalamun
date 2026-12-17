const origin = "https://www.zainalsalamun.web.id";
const pages = {
  "/": [
    "Zainal Salamun | Full-Stack & Mobile Developer in Jakarta",
    "Explore Zainal Salamun’s Android and Flutter apps, full-stack web platforms and interactive 3D websites. Based in Jakarta, Indonesia."
  ],
  "/about": [
    "About Zainal Salamun | Android, Flutter & Web Development",
    "Meet Zainal Salamun, a developer in Jakarta building mobile and web applications. Explore his background, engineering skills and development tools."
  ],
  "/project": [
    "Mobile, Web & 3D Projects | Zainal Salamun",
    "Browse Zainal Salamun’s portfolio of Flutter and Android apps, hospital booking systems, payment integrations and interactive 3D demos."
  ],
  "/certifications": [
    "Certifications & Training | Zainal Salamun",
    "Browse Zainal Salamun’s professional certifications, course providers and credentials in software development and product management."
  ],
  "/github": [
    "GitHub Activity & Repositories | Zainal Salamun",
    "Explore Zainal Salamun’s GitHub contributions, recent coding activity and selected repositories for mobile apps and web development."
  ],
  "/resume": [
    "Resume & Work Experience | Zainal Salamun",
    "Read Zainal Salamun’s work history in mobile and full-stack development, including projects at Yokke and HAWNAN Tech, and download his CV."
  ],
  "/project/yokke": [
    "Yokke IMS | Offline Flutter App by Zainal Salamun",
    "How Zainal Salamun built offline work orders for field technicians at Yokke, with GPS-tagged photos, EDC maintenance records and automatic sync."
  ],
  "/project/msp": [
    "Masjid Sejuta Pemuda | Flutter Payments by Zainal Salamun",
    "A Flutter case study covering MSPay and Xendit integration, QRIS donations, payment recovery and family subscriptions for Masjid Sejuta Pemuda."
  ],
  "/project/myringnet": [
    "MyRingNet | ISP Management Platform by Zainal Salamun",
    "See how Zainal Salamun connected customer accounts, billing, network usage and support tickets in a React and Node.js platform for an internet provider."
  ]
};

function metadata(path) {
  const [title, description] = pages[path];
  const url = origin + path;
  return {
    title, description, url,
    tags: {
      description, "og:title": title, "og:description": description, "og:url": url,
      "twitter:title": title, "twitter:description": description,
    },
    schema: {
      "@context": "https://schema.org",
      "@type": path === "/about" ? "ProfilePage" : "WebPage",
      name: title, description, url,
      [path === "/about" ? "mainEntity" : "author"]: {
        "@type": "Person", "@id": origin + "/#zainal", name: "Zainal Salamun",
        url: origin + "/", jobTitle: "Full-Stack & Mobile Developer",
        sameAs: ["https://github.com/zainalsalamun", "https://www.linkedin.com/in/zainal-salamun-660a9598/"]
      }
    }
  };
}

export { pages, metadata };
