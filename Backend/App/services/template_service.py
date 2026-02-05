"""
Template Service for generating submission templates for students
Supports: Social Enterprise, Action Research (Phase 1, 2, 3)
"""

from io import BytesIO
from datetime import datetime
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm, inch
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT


class SocialEnterpriseTemplateGenerator:
    """
    Generates a professional Social Enterprise submission template as PDF.
    Template is A4 Portrait format with pre-filled student information.
    """
    
    # A4 Portrait dimensions
    PAGE_WIDTH = A4[0]
    PAGE_HEIGHT = A4[1]
    MARGIN = 12 * mm
    
    # Spacing
    SECTION_SPACE = 8 * mm
    LINE_SPACE = 4 * mm
    LARGE_LINE_SPACE = 6 * mm
    
    # Font sizes
    HEADER_SIZE = 14
    TITLE_SIZE = 11
    LABEL_SIZE = 10
    BODY_SIZE = 9
    SMALL_SIZE = 8
    
    # Colors
    HEADER_COLOR = colors.HexColor("#003366")  # Dark blue
    BORDER_COLOR = colors.HexColor("#666666")  # Gray
    TEXT_COLOR = colors.HexColor("#000000")  # Black
    
    TEMPLATE_VERSION = "1.0"
    
    def __init__(self, student_id: str, student_name: str, grade: int, 
                 school_name: str, county: str, teacher_name: str = ""):
        """
        Initialize template generator with student information.
        
        Args:
            student_id: Student ID (e.g., "STU001")
            student_name: Full name of student
            grade: Grade level (10, 11, or 12)
            school_name: Name of school
            county: County/Region
            teacher_name: Teacher's full name (optional)
        """
        self.student_id = student_id
        self.student_name = student_name
        self.grade = grade
        self.school_name = school_name
        self.county = county
        self.teacher_name = teacher_name
        self.generated_date = datetime.utcnow()
        self.reference_number = self._generate_reference_number()
    
    def _generate_reference_number(self) -> str:
        """
        Generate unique reference number for this template.
        Format: SE-STU{student_id}-{date}-001
        Example: SE-STU001-20260205-001
        """
        date_str = self.generated_date.strftime("%Y%m%d")
        # Extract numeric part of student_id if it contains non-numeric
        student_num = ''.join(filter(str.isdigit, self.student_id)) or "001"
        return f"SE-STU{student_num}-{date_str}-001"
    
    def generate_pdf(self) -> bytes:
        """
        Generate the complete PDF template and return as bytes.
        Returns:
            PDF content as bytes
        """
        buffer = BytesIO()
        
        # Create PDF document with footer space
        doc = SimpleDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=self.MARGIN,
            leftMargin=self.MARGIN,
            topMargin=self.MARGIN,
            bottomMargin=25 * mm,  # Larger bottom margin for footer
            title=f"Social Enterprise Template - {self.student_name}"
        )
        
        # Build the content
        elements = []
        
        # Add header
        elements.append(self._build_header())
        elements.append(Spacer(1, 4 * mm))
        
        # Add student information section (compact)
        elements.extend(self._build_student_info_section())
        elements.append(Spacer(1, 4 * mm))
        
        # Add project information section (dominant space)
        elements.extend(self._build_project_info_section())
        elements.append(Spacer(1, 3 * mm))
        
        # Add declaration section
        elements.extend(self._build_declaration_section())
        
        # Build PDF with footer
        doc.build(elements, onFirstPage=self._add_footer, onLaterPages=self._add_footer)
        buffer.seek(0)
        return buffer.getvalue()
    
    def _build_header(self):
        """Build the professional header section."""
        header_style = ParagraphStyle(
            'CustomHeader',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.HEADER_SIZE,
            textColor=self.HEADER_COLOR,
            spaceAfter=6,
            alignment=TA_CENTER,
            fontName='Helvetica-Bold'
        )
        
        subtitle_style = ParagraphStyle(
            'Subtitle',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=10,
            textColor=self.HEADER_COLOR,
            spaceAfter=3,
            alignment=TA_CENTER,
            fontName='Helvetica'
        )
        
        elements = []
        elements.append(Paragraph("MINISTRY OF EDUCATION", header_style))
        elements.append(Paragraph("SECONDARY SCHOOL PROJECT SUBMISSION FORM", subtitle_style))
        elements.append(Paragraph("SOCIAL ENTERPRISE", subtitle_style))
        elements.append(Paragraph("Competency-Based Curriculum", subtitle_style))
        
        return Table(
            [[elements]],
            colWidths=[self.PAGE_WIDTH - (2 * self.MARGIN)],
            style=TableStyle([
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 6),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
                ('LINEBELOW', (0, -1), (-1, -1), 1.5, self.HEADER_COLOR),
            ])
        )
    
    def _add_footer(self, canvas, doc):
        """Add footer with template metadata."""
        footer_style = ParagraphStyle(
            'Footer',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.SMALL_SIZE - 1,
            textColor=colors.HexColor("#888888"),
            fontName='Helvetica',
            alignment=TA_CENTER
        )
        
        date_str = self.generated_date.strftime("%d/%m/%Y %H:%M")
        footer_text = f"Reference: {self.reference_number} | Version: {self.TEMPLATE_VERSION} | Generated: {date_str}"
        
        # Position footer at bottom of page
        footer_y = 8 * mm
        footer_width = self.PAGE_WIDTH - (2 * self.MARGIN)
        
        canvas.saveState()
        canvas.setFont("Helvetica", self.SMALL_SIZE - 1)
        canvas.setFillColor(colors.HexColor("#888888"))
        
        # Draw horizontal line above footer
        canvas.setLineWidth(0.5)
        canvas.setStrokeColor(colors.HexColor("#CCCCCC"))
        canvas.line(
            self.MARGIN,
            footer_y + 12,
            self.PAGE_WIDTH - self.MARGIN,
            footer_y + 12
        )
        
        # Draw footer text
        canvas.drawCentredString(
            self.PAGE_WIDTH / 2,
            footer_y,
            footer_text
        )
        
        canvas.restoreState()
    
    def _build_student_info_section(self):
        """Build the student information section with pre-filled data (compact)."""
        section_title_style = ParagraphStyle(
            'SectionTitle',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.TITLE_SIZE,
            textColor=colors.white,
            fontName='Helvetica-Bold',
            spaceAfter=6
        )
        
        label_style = ParagraphStyle(
            'Label',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.LABEL_SIZE,
            textColor=self.TEXT_COLOR,
            fontName='Helvetica-Bold',
            spaceAfter=2
        )
        
        value_style = ParagraphStyle(
            'Value',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.BODY_SIZE,
            textColor=self.TEXT_COLOR,
            fontName='Helvetica',
            spaceAfter=4
        )
        
        # Section title with background
        title_table = Table(
            [[Paragraph("SECTION 1: STUDENT INFORMATION", section_title_style)]],
            colWidths=[self.PAGE_WIDTH - 2 * self.MARGIN],
            style=TableStyle([
                ('BACKGROUND', (0, 0), (-1, -1), self.HEADER_COLOR),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
            ])
        )
        
        # Student info grid
        student_data = [
            [
                Paragraph(f"<b>Student ID:</b> {self.student_id}", value_style),
                Paragraph(f"<b>Grade:</b> Grade {self.grade}", value_style),
            ],
            [
                Paragraph(f"<b>Name:</b> {self.student_name}", value_style),
                Paragraph(f"<b>County:</b> {self.county}", value_style),
            ],
            [
                Paragraph(f"<b>School:</b> {self.school_name}", value_style),
                Paragraph("", value_style),
            ]
        ]
        
        info_table = Table(
            student_data,
            colWidths=[
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
            ],
            style=TableStyle([
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                ('TOPPADDING', (0, 0), (-1, -1), 3),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
                ('LINEBELOW', (0, -1), (-1, -1), 0.5, self.BORDER_COLOR),
            ])
        )
        
        elements = [title_table, Spacer(1, 4 * mm), info_table]
        return elements
    
    def _build_project_info_section(self):
        """Build the project information section for student to fill (dominant space)."""
        section_title_style = ParagraphStyle(
            'SectionTitle',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.TITLE_SIZE,
            textColor=colors.white,
            fontName='Helvetica-Bold',
            spaceAfter=6
        )
        
        label_style = ParagraphStyle(
            'Label',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.LABEL_SIZE,
            textColor=self.TEXT_COLOR,
            fontName='Helvetica-Bold',
            spaceAfter=3
        )
        
        # Section title
        title_table = Table(
            [[Paragraph("SECTION 2: PROJECT INFORMATION", section_title_style)]],
            colWidths=[self.PAGE_WIDTH - 2 * self.MARGIN],
            style=TableStyle([
                ('BACKGROUND', (0, 0), (-1, -1), self.HEADER_COLOR),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
            ])
        )
        
        elements = [title_table, Spacer(1, 3 * mm)]
        
        # Project Title
        elements.append(Paragraph("Project Title:", label_style))
        elements.append(self._create_text_box_with_lines(1))
        elements.append(Spacer(1, 2 * mm))
        
        # Category
        elements.append(Paragraph("Category:", label_style))
        elements.append(self._create_text_box_with_lines(1))
        elements.append(Spacer(1, 2 * mm))
        
        # Idea Description (expanded to dominant space)
        elements.append(Paragraph("Idea Description:", label_style))
        elements.append(self._create_text_box_with_lines(10))
        
        return elements
    
    def _create_text_box_with_lines(self, num_lines: int):
        """
        Create a text box with ruled lines for handwriting.
        
        Args:
            num_lines: Number of lines to display
        """
        line_height = 6 * mm
        
        # Create rows for each line
        rows = []
        for i in range(num_lines):
            rows.append([''])
        
        table = Table(
            rows,
            colWidths=[self.PAGE_WIDTH - 2 * self.MARGIN],
            rowHeights=[line_height] * num_lines,
            style=TableStyle([
                ('LINEBELOW', (0, 0), (-1, -1), 0.5, self.BORDER_COLOR),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                ('LEFTPADDING', (0, 0), (-1, -1), 3),
                ('RIGHTPADDING', (0, 0), (-1, -1), 3),
                ('TOPPADDING', (0, 0), (-1, -1), 2),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
            ])
        )
        
        return table
    
    def _build_declaration_section(self):
        """Build the declaration/signature section."""
        section_title_style = ParagraphStyle(
            'SectionTitle',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.TITLE_SIZE,
            textColor=colors.white,
            fontName='Helvetica-Bold',
            spaceAfter=6
        )
        
        label_style = ParagraphStyle(
            'Label',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.LABEL_SIZE,
            textColor=self.TEXT_COLOR,
            fontName='Helvetica-Bold',
            spaceAfter=3
        )
        
        body_style = ParagraphStyle(
            'Body',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=self.BODY_SIZE,
            textColor=self.TEXT_COLOR,
            fontName='Helvetica',
            spaceAfter=2
        )
        
        # Section title
        title_table = Table(
            [[Paragraph("SECTION 3: DECLARATION", section_title_style)]],
            colWidths=[self.PAGE_WIDTH - 2 * self.MARGIN],
            style=TableStyle([
                ('BACKGROUND', (0, 0), (-1, -1), self.HEADER_COLOR),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
            ])
        )
        
        elements = [title_table, Spacer(1, 6 * mm)]
        
        # Student declaration
        elements.append(Paragraph("Student Declaration:", label_style))
        elements.append(Spacer(1, 2 * mm))
        
        sig_data = [
            [
                Paragraph("Student Signature: ___________________", body_style),
                Paragraph("Date: __/__/____", body_style),
            ]
        ]
        
        sig_table = Table(
            sig_data,
            colWidths=[
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
            ],
            style=TableStyle([
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
            ])
        )
        
        elements.append(sig_table)
        elements.append(Spacer(1, 8 * mm))
        
        # Teacher declaration
        elements.append(Paragraph("Teacher Verification:", label_style))
        elements.append(Spacer(1, 2 * mm))
        
        teacher_name = self.teacher_name if self.teacher_name else "___________________"
        
        teacher_data = [
            [
                Paragraph(f"Teacher Name: {teacher_name}", body_style),
                Paragraph("", body_style),
            ],
            [
                Paragraph("Signature: ___________________", body_style),
                Paragraph("Date: __/__/____", body_style),
            ]
        ]
        
        teacher_table = Table(
            teacher_data,
            colWidths=[
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
                (self.PAGE_WIDTH - 2 * self.MARGIN) / 2,
            ],
            style=TableStyle([
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ])
        )
        
        elements.append(teacher_table)
        
        return elements
