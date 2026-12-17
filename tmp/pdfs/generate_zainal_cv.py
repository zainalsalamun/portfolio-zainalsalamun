from pathlib import Path
import shutil

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    PageBreak,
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
ACCENT = colors.HexColor("#006D87")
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
    fontSize=9.3,
    leading=10.5,
    textColor=MUTED,
)
section_style = ParagraphStyle(
    "Section",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=13,
    textColor=ACCENT,
    spaceBefore=10,
    spaceAfter=4,
    uppercase=True,
    tracking=1.25,
)
body_style = ParagraphStyle(
    "Body",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10.2,
    leading=14,
    textColor=NAVY,
)
job_title_style = ParagraphStyle(
    "JobTitle",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=11.6,
    leading=15,
    textColor=NAVY,
)
job_meta_style = ParagraphStyle(
    "JobMeta",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=9.6,
    leading=10,
    textColor=MUTED,
    alignment=TA_RIGHT,
)
bullet_style = ParagraphStyle(
    "Bullet",
    parent=body_style,
    leftIndent=12,
    firstLineIndent=0,
    bulletIndent=0,
    spaceBefore=2,
    spaceAfter=0.5,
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


def job(company, role, period, details, bullets):
    rows = [
        [
            Paragraph(f"{role} | {company}", job_title_style),
            Paragraph(period, job_meta_style),
        ]
    ]
    table = Table(rows, colWidths=[doc.width - 12 - 112, 112])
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
    content = [table, Paragraph(details, role_style)]
    content.extend(
        Paragraph(f"<bullet>&bull;</bullet>{item}", bullet_style)
        for item in bullets
    )
    content.append(Spacer(1, 9))
    return content


doc = SimpleDocTemplate(
    str(OUTPUT_PDF),
    pagesize=A4,
    rightMargin=18 * mm,
    leftMargin=18 * mm,
    topMargin=14 * mm,
    bottomMargin=17 * mm,
    title="Zainal Salamun - Curriculum Vitae",
    author="Zainal Salamun",
    subject="Mobile Developer and Full Stack Engineer",
)

story = [
    Paragraph("Zainal Salamun", name_style),
    Paragraph("Mobile Developer | Full Stack Engineer", role_style),
    Spacer(1, 3),
    Paragraph(
        'Jakarta, Indonesia &nbsp; | &nbsp; <link href="mailto:zainalsalamun@gmail.com">zainalsalamun@gmail.com</link> &nbsp; | &nbsp; '
        '<link href="https://www.linkedin.com/in/zainal-salamun-660a9598/" '
        'color="#52605F">LinkedIn</link> &nbsp;&nbsp;|&nbsp;&nbsp; '
        '<link href="https://github.com/zainalsalamun" color="#52605F">GitHub</link> '
        '&nbsp;&nbsp;|&nbsp;&nbsp; '
        '<link href="https://www.zainalsalamun.web.id/" '
        'color="#52605F">Portfolio</link>',
        contact_style,
    ),
    Spacer(1, 5),
    HRFlowable(width="100%", thickness=2.2, color=ACCENT, spaceAfter=4),
]

story += section("Profile")
story.append(Paragraph(
    "I started building native Android apps for hospital reservations in 2016 and later developed "
    "Flutter apps for merchant payments. At Yokke, I develop offline workflows for technicians. "
    "I also build web applications and APIs for RingNet's broadband operations.",
    body_style,
))

story += section("Technical skills")
for label, tools in [
    ("Mobile", "Flutter, Dart, Kotlin, Java, Android SDK, BLoC/Cubit, GetX, Provider, ObjectBox"),
    ("Web and APIs", "React, Next.js, Node.js, Express, REST, PostgreSQL, Prisma, JWT"),
    ("Architecture and delivery", "Clean Architecture, MVVM, Docker, GitHub Actions, Firebase, TestFlight"),
]:
    story.append(Paragraph(f"<b>{label}:</b> {tools}", body_style))

story += section("Professional experience")
story += job(
    "Yokke", "Assistant Manager - Mobile Developer", "Dec 2024 - Present",
    "Full-time | Greater Jakarta, Indonesia",
    [
        "Develop the Flutter Inventory Management System (IMS) for Android. Technicians can record visits offline and sync updates with the IMS backend when connectivity returns.",
        "Built work orders for preventive and corrective maintenance, including technician assignments, visit status updates and validation rules for each type of work.",
        "Added GPS coordinates, location names and timestamps to field photos. Built tools to track EDC terminals by serial number and condition and reconcile inventory during stock counts.",
    ],
)
story += job(
    "PT Ring Media Nusantara (RingNet)", "Full Stack Engineer", "Dec 2025 - Present",
    "Freelance | Hybrid | Special Region of Yogyakarta, Indonesia",
    [
        "Build and maintain MyRingNet for ISP staff to manage customers, partners, internet plans, payments, documents and support tickets. Added usage charts and customer location maps.",
        "Developed modules for network points of presence, RADIUS routers, authentication profiles and session history. Built REST APIs with JWT authentication and role-based permissions.",
        "Built RingNet Invoice Management with automatic invoice numbering, PDF and QR code generation, WhatsApp billing messages, transfer receipts and bank, e-wallet and QRIS payments.",
        "Deploy to a VPS using Docker, PostgreSQL migrations and GitHub Actions. Monitor production with health checks and structured request logs.",
    ],
)
story += job(
    "HAWNAN Tech", "Mobile Developer", "May 2026 - Oct 2026",
    "Freelance | Remote | Sukabumi, West Java, Indonesia",
    [
        "Developed Phase 3 of Masjid Sejuta Pemuda in Flutter. Built exams with automatic digital certificate generation and downloads, and added family subscription plans.",
        "Integrated MSPay and Xendit for donations, event registration, wallet top-ups and point-of-sale payments. Supported QRIS, virtual accounts and manual transfers.",
        "Built a shared light and dark theme system and redesigned the home screen and navigation using BLoC/Cubit, ObjectBox, Freezed, GetIt, Injectable and Dio.",
    ],
)

story += [PageBreak(), Paragraph("Zainal Salamun", name_style),
          Paragraph("Mobile Developer | Full Stack Engineer", role_style), Spacer(1, 6),
          HRFlowable(width="100%", thickness=2.2, color=ACCENT)]
story += section("Earlier experience")
story += job(
    "Binar Academy", "Mobile Developer", "Apr 2021 - Dec 2024",
    "Contract | Hybrid | Greater Jakarta, Indonesia",
    [
        "Built Flutter apps for Android and iOS with design and backend teams. Translated Figma designs into screens, integrated REST APIs with Dio and managed state with GetX and Provider.",
        "Integrated OTP verification, bank transfers and QRIS payments for Yokke Biz Lite, a point-of-sale app for merchants.",
        "Implemented static QRIS generation via PTEN for OCBC Nyala Bisnis Merchant. Integrated Firebase and OneSignal notifications and configured build flavors using MVVM.",
        "Supported system integration and user acceptance testing, fixed defects and distributed test builds through TestFlight and Firebase App Distribution.",
    ],
)
story += job(
    "Jutive Group", "Flutter Developer", "Nov 2023 - Apr 2024",
    "Freelance | Remote | Singapore",
    [
        "Built EZYHRM from UI designs, combining location-based attendance, face detection and Face ID authentication for employee check-ins.",
        "Implemented payslips, reimbursement tracking, leave requests and timesheet submissions using GetX, Dio, local storage, Geolocator and Camera.",
    ],
)
story += job(
    "Buana Varia Komputama", "Android Developer", "Nov 2016 - Apr 2021",
    "Full-time | South Jakarta, Indonesia",
    [
        "As the sole Android developer, built and maintained native Java apps for hospital reservations. Patients could check doctor schedules, book visits, review past reservations and see room availability.",
        "Integrated hospital APIs, wrote unit tests and resolved production issues. Managed releases across development, staging and production environments.",
    ],
)

story += section("Internships")
story += job(
    "Binar Academy", "Student Fullstack Web Development", "Nov 2023 - May 2024",
    "Remote | Greater Jakarta, Indonesia",
    [
        "Led the final project team. Built React interfaces and Express APIs with PostgreSQL and Knex. Practiced authentication, API documentation, frontend and backend testing, and VPS deployment.",
    ],
)
story += job(
    "Jago Flutter", "Product Manager", "Sep 2023 - Oct 2023",
    "Remote | Special Region of Yogyakarta, Indonesia",
    [
        "Wrote product requirements and planned the timeline for a mobile showroom catalog. Reviewed sprint plans weekly with developers and presented the final project.",
    ],
)
story += job(
    "Binar Academy", "Student Product Management", "Oct 2022 - Mar 2023",
    "Remote | Greater Jakarta, Indonesia",
    [
        "Developed personas, mapped customer journeys and defined MVP requirements and success metrics. Worked with UI/UX designers on wireframes and workflows for a Flash Coffee app redesign.",
    ],
)
story += section("Education")
story.append(Paragraph(
    "<b>Bachelor of Informatics</b> | Universitas Teknologi Digital Indonesia (formerly STMIK Akakom) | 2012 - 2016",
    body_style,
))


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(LIGHT)
    canvas.line(57, 41, A4[0] - 57, 41)
    canvas.setFont("Helvetica", 9)
    canvas.setFillColor(MUTED)
    canvas.drawString(57, 26, "Zainal Salamun   /   www.zainalsalamun.web.id")
    canvas.drawRightString(A4[0] - 57, 26, f"Page {doc.page}")
    canvas.restoreState()


doc.build(story, onFirstPage=footer, onLaterPages=footer)
shutil.copyfile(OUTPUT_PDF, PORTFOLIO_PDF)
