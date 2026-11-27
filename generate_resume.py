import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            super().showPage()
        super().save()

    def draw_page_number(self, page_count):
        # We enforce a single-page resume, but this is a nice professional touch.
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#4A5568"))
        
        # Draw a subtle footer line
        self.setStrokeColor(colors.HexColor("#E2E8F0"))
        self.setLineWidth(0.5)
        self.line(28, 25, 567, 25)
        
        # Footer text
        self.drawString(28, 14, "Rohit Dangi — Portfolio: rohitprtfio.netlify.app")
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(567, 14, page_text)
        self.restoreState()

def build_resume(output_path):
    # A4 dimensions: 595.27 x 841.89 points
    # 28pt margins -> 539.27pt width, 785.89pt height
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=28,
        rightMargin=28,
        topMargin=28,
        bottomMargin=36  # Extra room for footer
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor("#1A202C")
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor("#9e7d3b")  # Gold accent from portfolio
    )
    
    contact_style = ParagraphStyle(
        'ContactInfo',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        alignment=2,  # Right aligned
        textColor=colors.HexColor("#2D3748")
    )
    
    section_header_style = ParagraphStyle(
        'SectionHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13,
        textColor=colors.HexColor("#1A202C")
    )
    
    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#2D3748")
    )
    
    bold_body_style = ParagraphStyle(
        'BoldBodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#2D3748")
    )
    
    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor("#2D3748")
    )

    story = []

    # 1. Header (Name, Title on Left; Contact Info on Right)
    left_header = [
        Paragraph("ROHIT DANGI", title_style),
        Spacer(1, 2),
        Paragraph("FULL-STACK DEVELOPER &amp; AI/ML ENTHUSIAST", subtitle_style),
        Spacer(1, 1),
        Paragraph("B.Tech Computer Science &amp; Engineering (AI &amp; ML) Student", ParagraphStyle('SubSub', parent=body_style, fontSize=8.5, textColor=colors.HexColor("#4A5568")))
    ]
    
    right_contact = [
        Paragraph("<b>Email:</b> rohitdangi0829@gmail.com", contact_style),
        Paragraph("<b>GitHub:</b> github.com/rohitddangi", contact_style),
        Paragraph("<b>LinkedIn:</b> linkedin.com/in/rohit-dangi-b1806b33a", contact_style),
        Paragraph("<b>Portfolio:</b> rohitprtfio.netlify.app", contact_style),
        Paragraph("<b>Location:</b> Bhopal, Madhya Pradesh, India", contact_style)
    ]
    
    header_table = Table([[left_header, right_contact]], colWidths=[310, 229])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 6))

    # Helper for Section Headers
    def add_section_header(title):
        p = Paragraph(title.upper(), section_header_style)
        t = Table([[p]], colWidths=[539])
        t.setStyle(TableStyle([
            ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('LINEBELOW', (0, 0), (-1, -1), 0.75, colors.HexColor("#c5a059")),  # Theme gold border
        ]))
        story.append(t)
        story.append(Spacer(1, 4))

    # 2. Professional Summary
    add_section_header("Professional Summary")
    summary_text = (
        "Passionate and detail-oriented B.Tech Computer Science & Engineering (AI & ML) student and "
        "Full-Stack Developer with hands-on experience building interactive, responsive, and performance-optimized "
        "web applications. Proficient in the MERN stack (MongoDB, Express, React, Node.js), C, Java, and Python. "
        "Actively applying logical problem-solving skills and exploring the integration of AI models to "
        "develop scalable and user-centric digital products."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 6))

    # 3. Technical Skills
    add_section_header("Technical Expertise")
    skills_data = [
        [
            Paragraph("<b>Languages:</b>", bold_body_style),
            Paragraph("JavaScript (ES6+), C Programming, Core Java, Basic Python", body_style)
        ],
        [
            Paragraph("<b>Web Tech &amp; Databases:</b>", bold_body_style),
            Paragraph("React.js, Node.js, Express.js, MongoDB, Tailwind CSS, HTML5, CSS3", body_style)
        ],
        [
            Paragraph("<b>Tools &amp; Libraries:</b>", bold_body_style),
            Paragraph("Git &amp; GitHub, VS Code, Postman, REST APIs, Web Audio API, Leaflet.js", body_style)
        ],
        [
            Paragraph("<b>AI &amp; Emerging Tech:</b>", bold_body_style),
            Paragraph("LLM API Integration, Prompt Engineering, LangChain, Conversational Flows", body_style)
        ]
    ]
    skills_table = Table(skills_data, colWidths=[125, 414])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 1.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 6))

    # 4. Experience
    add_section_header("Professional &amp; Freelance Experience")
    
    def add_experience_item(title, company, date, bullets):
        exp_title = Paragraph(f"<b>{title}</b> &mdash; <i>{company}</i>", body_style)
        exp_date = Paragraph(f"<b>{date}</b>", ParagraphStyle('RightDate', parent=body_style, alignment=2))
        
        exp_header = Table([[exp_title, exp_date]], colWidths=[380, 159])
        exp_header.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 1),
        ]))
        story.append(exp_header)
        
        for bullet in bullets:
            bullet_p = Paragraph(f"&bull; {bullet}", bullet_style)
            bullet_table = Table([[bullet_p]], colWidths=[539])
            bullet_table.setStyle(TableStyle([
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
                ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                ('TOPPADDING', (0, 0), (-1, -1), 0.5),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
            ]))
            story.append(bullet_table)
        story.append(Spacer(1, 4))

    add_experience_item(
        "Freelance Full-Stack Developer",
        "Self-Employed / Client Projects",
        "June 2025 – Present",
        [
            "Design and build responsive frontend layouts in React.js featuring smooth user experiences and premium micro-animations.",
            "Develop custom Express.js servers and structured REST APIs integrated with MongoDB for database operations.",
            "Successfully hosted and deployed end-to-end applications including Nexus Calculator and Weather Hub for active client portfolios."
        ]
    )

    add_experience_item(
        "MERN Stack Developer (Trainee)",
        "Sheryians Coding School & WsCube Tech",
        "May 2025 – Present",
        [
            "Engaged in an intensive 10-month curriculum covering advanced HTML5/CSS3, JavaScript, React.js, Node.js, Express, and MongoDB.",
            "Built dynamic single-page applications (SPAs) integrating JWT-based session validation, secure routing, and custom middlewares.",
            "Implemented version control architectures, managing branching workflows, conflict resolutions, and commit trees via Git & GitHub."
        ]
    )

    add_experience_item(
        "Internshala Student Partner (ISP)",
        "Internshala",
        "June 2026 – Present",
        [
            "Selected to represent the platform on campus, bridging the gap between student communities and professional industry opportunities.",
            "Lead technical awareness drives, promoting online skill certifications and internship applications among 200+ students.",
            "Collaborate with the growth marketing team to organize campus campaigns and distribute career development resources."
        ]
    )

    add_experience_item(
        "Competitive Programmer & Logic Builder",
        "CodeChef & Campus Coding Events",
        "Dec 2024 – Present",
        [
            "Earning the Bronze Badge on CodeChef for successfully solving 50+ algorithm, array, and string manipulation challenges.",
            "Competed in TIT Bhopal's CodeSprint 2.0 hackathon, implementing efficient searching, sorting, and memory structures under tight time constraints."
        ]
    )
    story.append(Spacer(1, 2))

    # 5. Key Projects
    add_section_header("Key Projects")

    def add_project_item(title, tech_stack, bullets):
        proj_title = Paragraph(f"<b>{title}</b> &mdash; <font color='#666666'><i>{tech_stack}</i></font>", body_style)
        story.append(proj_title)
        
        for bullet in bullets:
            bullet_p = Paragraph(f"&bull; {bullet}", bullet_style)
            bullet_table = Table([[bullet_p]], colWidths=[539])
            bullet_table.setStyle(TableStyle([
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
                ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                ('TOPPADDING', (0, 0), (-1, -1), 0.5),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
            ]))
            story.append(bullet_table)
        story.append(Spacer(1, 3))

    add_project_item(
        "AI Career Assistant",
        "React.js, Python, Node.js, LLM APIs, Tailwind CSS",
        [
            "Built a full-stack career assistant leveraging LLM APIs for automated resume scoring, skill gap analysis, and tailored cover letter generation.",
            "Implemented conversation context windowing and LangChain-style prompt chaining to deliver multi-turn interactions under 2 seconds."
        ]
    )

    add_project_item(
        "Weather Hub",
        "React.js, Tailwind CSS, Leaflet.js, Weather API",
        [
            "Developed an interactive weather dashboard with Leaflet map overlays, personalized welcome flows, and an AI Weather Assistant chatbot.",
            "Created a dynamic, weather-state checklist builder that auto-generates recommended packing items based on UV index and Air Quality ratings."
        ]
    )

    add_project_item(
        "Nexus Calculator",
        "HTML5, CSS3, JavaScript, Web Audio API",
        [
            "Designed a futuristic computing console with simple/scientific layouts, customized gold neon styling, and Web Audio synthesized keystrokes.",
            "Engineered an expression sanitizer and evaluation pipeline using safe math parsing and regex to prevent runtime exceptions."
        ]
    )
    story.append(Spacer(1, 2))

    # 6. Education & Credentials
    add_section_header("Education &amp; Credentials")
    
    edu_left = [
        Paragraph("<b>B.Tech in Computer Science &amp; Engineering (AI &amp; ML)</b>", body_style),
        Paragraph("VTU Affiliated University &mdash; <i>Bhopal, MP, India</i>", ParagraphStyle('EduSub', parent=body_style, fontSize=8.5, textColor=colors.HexColor("#4A5568")))
    ]
    edu_right = [
        Paragraph("<b>2024 – 2028</b>", ParagraphStyle('EduDate', parent=body_style, alignment=2)),
        Paragraph("<i>2nd-Year Student</i>", ParagraphStyle('EduGrade', parent=body_style, alignment=2, fontSize=8.5, textColor=colors.HexColor("#4A5568")))
    ]
    
    edu_table = Table([[edu_left, edu_right]], colWidths=[380, 159])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
    ]))
    story.append(edu_table)
    
    cert_text = (
        "<b>Certifications:</b> MERN Fullstack Web Development (Sheryians Coding School, 10-Mo. Bootcamp) &bull; "
        "Problem Solver Bronze Badge (CodeChef) &bull; C Programming Certificate (Sheryians) &bull; "
        "AI for Beginners (HP LIFE) &bull; Git &amp; GitHub Masterclass (WsCube Tech) &bull; Future AI Skills (WsCube Tech)"
    )
    story.append(Paragraph(cert_text, ParagraphStyle('CertList', parent=body_style, fontSize=8, leading=11)))

    # Build the document
    doc.build(story, canvasmaker=NumberedCanvas)

if __name__ == "__main__":
    # Compile directly into public assets
    os.makedirs("public/assets", exist_ok=True)
    build_resume("public/assets/Rohit_Dangi_Resume.pdf")
    build_resume("public/assets/resume.pdf")
    print("Resume PDF built successfully in public/assets/!")
