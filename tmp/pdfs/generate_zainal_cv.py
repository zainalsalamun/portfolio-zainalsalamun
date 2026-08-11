from pathlib import Path
import shutil

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[2]
OUTPUT_DIR = ROOT / "output" / "pdf"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_PDF = OUTPUT_DIR / "zainal_salamun_cv.pdf"
PORTFOLIO_PDF = ROOT / "src" / "Assets" / "zainal_salamun_cv.pdf"

NAVY = colors.HexColor("#13242B")
GREEN = colors.HexColor("#8BB928")
MUTED = colors.HexColor("#52605F")
LIGHT = colors.HexColor("#E4E8E3")


styles = getSampleStyleSheet()
name_style = ParagraphStyle(
    "Name",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=25,
    leading=27,
    textColor=NAVY,
    alignment=TA_LEFT,
    spaceAfter=2,
)
role_style = ParagraphStyle(
    "Role",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10.2,
    leading=13,
    textColor=MUTED,
)
contact_style = ParagraphStyle(
    "Contact",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=7.7,
    leading=10.5,
    textColor=MUTED,
)
section_style = ParagraphStyle(
    "Section",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=8.3,
    leading=10,
    textColor=GREEN,
    spaceBefore=6,
    spaceAfter=4,
    uppercase=True,
    tracking=1.25,
)
body_style = ParagraphStyle(
    "Body",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8.15,
    leading=11.2,
    textColor=NAVY,
)
skill_style = ParagraphStyle(
    "Skill",
    parent=body_style,
    fontSize=7.8,
    leading=10.3,
)
job_title_style = ParagraphStyle(
    "JobTitle",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=9.2,
    leading=11.5,
    textColor=NAVY,
)
job_meta_style = ParagraphStyle(
    "JobMeta",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=7.7,
    leading=10,
    textColor=MUTED,
    alignment=TA_LEFT,
)
bullet_style = ParagraphStyle(
    "Bullet",
    parent=body_style,
    leftIndent=8,
    firstLineIndent=-5,
    bulletIndent=0,
    spaceBefore=0.5,
    spaceAfter=0.5,
)
education_style = ParagraphStyle(
    "Education",
    parent=body_style,
    fontSize=8,
    leading=10.5,
)


def section(title):
    return [
        Paragraph(title.upper(), section_style),
        HRFlowable(
            width="100%",
            thickness=0.6,
            color=LIGHT,
            spaceBefore=0,
            spaceAfter=4,
        ),
    ]


def job(company, role, period, bullets):
    rows = [
        [
            Paragraph(f"{role} | {company}", job_title_style),
            Paragraph(period, job_meta_style),
        ]
    ]
    table = Table(rows, colWidths=[132 * mm, 40 * mm])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("ALIGN", (1, 0), (1, 0), "RIGHT"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ]
        )
    )
    content = [table]
    content.extend(
        Paragraph(f"<bullet>&bull;</bullet>{item}", bullet_style)
        for item in bullets
    )
    content.append(Spacer(1, 3))
    return content


doc = SimpleDocTemplate(
    str(OUTPUT_PDF),
    pagesize=A4,
    rightMargin=18 * mm,
    leftMargin=18 * mm,
    topMargin=14 * mm,
    bottomMargin=12 * mm,
    title="Zainal Salamun - Curriculum Vitae",
    author="Zainal Salamun",
    subject="Mobile Developer and Software Engineer",
)

story = [
    Paragraph("Zainal Salamun", name_style),
    Paragraph("Assistant Manager - Mobile Developer | Software Engineer", role_style),
    Spacer(1, 3),
    Paragraph(
        'Jakarta, Indonesia &nbsp;&nbsp;|&nbsp;&nbsp; '
        '<link href="https://www.linkedin.com/in/zainal-salamun-660a9598/" '
        'color="#52605F">LinkedIn</link> &nbsp;&nbsp;|&nbsp;&nbsp; '
        '<link href="https://github.com/zainalsalamun" color="#52605F">GitHub</link> '
        '&nbsp;&nbsp;|&nbsp;&nbsp; '
        '<link href="https://www.zainalsalamun.web.id/" '
        'color="#52605F">Portfolio</link>',
        contact_style,
    ),
    Spacer(1, 5),
    HRFlowable(width="100%", thickness=2.2, color=GREEN, spaceAfter=4),
]

story += section("Professional Summary")
story += [
    Paragraph(
        "Mobile developer and software engineer with 9+ years of experience "
        "building reliable mobile and full-stack products across financial services, "
        "healthcare, HR, ISP operations, and field operations. Experienced across the full product "
        "lifecycle, from architecture and UI implementation to API integration, "
        "testing, release, and long-term maintenance. Focused on clean architecture, "
        "offline-first workflows, performance, and maintainable code.",
        body_style,
    )
]

story += section("Core Skills")
skills = [
    [
        Paragraph("<b>Mobile</b><br/>Flutter, Dart, Kotlin, Java, Android SDK", skill_style),
        Paragraph("<b>Architecture</b><br/>Clean Architecture, MVVM, SOLID, GetIt", skill_style),
        Paragraph("<b>State and Data</b><br/>BLoC/Cubit, GetX, Provider, ObjectBox", skill_style),
    ],
    [
        Paragraph("<b>Platform Services</b><br/>Firebase, OneSignal, GPS, Camera", skill_style),
        Paragraph("<b>Delivery</b><br/>Docker, GitHub Actions, SIT/UAT, TestFlight", skill_style),
        Paragraph("<b>Web and Backend</b><br/>React, Next.js, Node.js, Express, PostgreSQL", skill_style),
    ],
]
skills_table = Table(skills, colWidths=[57.3 * mm, 57.3 * mm, 57.3 * mm])
skills_table.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 4),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ]
    )
)
story.append(skills_table)

story += section("Professional Experience")
story += job(
    "HAWNAN Tech",
    "Mobile Developer (Part-time, Remote)",
    "May 2026 - Present",
    [
        "Develop the Masjid Sejuta Pemuda (Hawnan Phase 3) mobile application, delivering the Exam and Certification modules end-to-end, including automatic digital certificate generation and download.",
        "Extend the Jamaah Subscription system with support for family subscription packages and related user flows.",
        "Design a comprehensive light and dark theme architecture from the foundation level, ensuring smooth visual transitions across reusable components.",
        "Lead a major UI/UX redesign of the home page, navigation, and critical components using glassmorphism to create a modern premium experience.",
        "<b>Stack:</b> Flutter, Dart, BLoC/Cubit, ObjectBox, Freezed, GetIt/Injectable, Dio, and UI/UX implementation.",
    ],
)
story += job(
    "PT Ring Media Nusantara",
    "Full-stack Developer (Project-based)",
    "2025 - Present",
    [
        "Build MyRingNet, a full-stack ISP operations platform spanning customers, partners, service packages, billing, finance, documents, support tickets, POP/Radius infrastructure, analytics, maps, and notifications.",
        "Develop Ringnet Invoice Management with invoice and payment tracking, proof uploads, dynamic payment methods, finance records, support chat tracking, PDF/QR generation, and WhatsApp-ready billing.",
        "Deliver secure REST APIs and responsive admin dashboards using Next.js, React, Node.js, Express, Prisma/PostgreSQL, JWT, Docker, PM2, and GitHub Actions CI/CD.",
    ],
)
story += job(
    "Yokke",
    "Assistant Manager - Mobile Developer",
    "Dec 2024 - Present",
    [
        "Develop and maintain a Flutter-based Inventory Management System for field operations using clean architecture and scalable state management.",
        "Deliver offline-first work order, EDC monitoring, stock opname, GPS camera, photo upload, validation, and synchronization workflows.",
        "Collaborate with backend and product teams to translate operational requirements into reliable API integrations and mobile business logic.",
    ],
)
story += job(
    "Binar Academy",
    "Mobile Developer",
    "Apr 2021 - Dec 2024",
    [
        "Built and maintained Flutter applications for Android and iOS, including YokkeBiz Lite POS and OCBC Nyala Bisnis Merchant.",
        "Implemented GetX, Dio, Firebase, OneSignal, OTP, QRIS, payment integrations, build flavors, and MVVM architecture.",
        "Supported debugging, performance improvements, SIT/UAT, TestFlight, and Firebase Distribution releases.",
    ],
)
story += job(
    "Jutive Group",
    "Freelance Flutter Developer",
    "Nov 2023 - Apr 2024",
    [
        "Converted UI/UX designs into an HR mobile product with location and Face ID attendance, payslips, reimbursement, leave, and timesheets.",
        "Integrated GetX, Dio, local storage, geolocation, camera, image picker, and shared preferences.",
    ],
)
story += job(
    "Buana Varia Komputama",
    "Android Developer",
    "Nov 2016 - Apr 2021",
    [
        "Designed, built, released, and maintained native Android healthcare applications as a solo Android developer.",
        "Delivered patient reservations, doctor schedules, reservation history, medical information, API integrations, testing, and multi-environment deployments.",
    ],
)

story += section("Education")
story += [
    Paragraph(
        "<b>Bachelor of Informatics</b> | Universitas Teknologi Digital Indonesia "
        "(formerly STMIK Akakom) | 2012 - 2016",
        education_style,
    )
]

doc.build(story)
shutil.copyfile(OUTPUT_PDF, PORTFOLIO_PDF)
print(OUTPUT_PDF)
print(PORTFOLIO_PDF)
