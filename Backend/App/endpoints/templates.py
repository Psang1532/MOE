"""
Template Endpoints
Provides API endpoints for generating and downloading submission templates.
"""

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import StreamingResponse
from app.services.template_service import SocialEnterpriseTemplateGenerator
from io import BytesIO

router = APIRouter(prefix="/templates", tags=["templates"])

# Mock teacher data (from frontend)
MOCK_TEACHERS = {
    'teacher-001': {
        'name': 'Mr. John Kamau',
        'employeeNumber': 'MOE/T/67890',
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    }
}

# Mock student data (from frontend)
MOCK_STUDENTS = [
    {
        'id': 'student-001',
        'name': 'Mary Wanjiku Kamau',
        'admissionNumber': 'MOE/S/12345',
        'grade': 11,
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    },
    {
        'id': 'student-002',
        'name': 'James Ochieng',
        'admissionNumber': 'MOE/S/67890',
        'grade': 11,
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    },
    {
        'id': 'student-003',
        'name': 'Grace Mwangi',
        'admissionNumber': 'MOE/S/67891',
        'grade': 12,
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    },
    {
        'id': 'student-004',
        'name': 'Sarah Njeri',
        'admissionNumber': 'MOE/S/67892',
        'grade': 11,
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    },
    {
        'id': 'student-005',
        'name': 'David Kipchoge',
        'admissionNumber': 'MOE/S/67893',
        'grade': 10,
        'schoolName': 'ABC Secondary School',
        'county': 'Nairobi',
    },
]


@router.get("/students")
async def get_all_students():
    """
    Get list of all students in the system.
    For MVP, returns all students (no teacher-student relationship yet).
    
    Returns:
        List of students with their information
    """
    return {
        "students": MOCK_STUDENTS,
        "count": len(MOCK_STUDENTS)
    }


@router.get("/social-enterprise/{student_id}")
async def download_social_enterprise_template(student_id: str, teacher_id: str = "teacher-001"):
    """
    Generate and download Social Enterprise template for a specific student.
    
    Args:
        student_id: Student ID (e.g., "student-001")
        teacher_id: Teacher ID (optional, for pre-filling teacher name)
    
    Returns:
        PDF file as download
    """
    try:
        # Find student
        student = next((s for s in MOCK_STUDENTS if s['id'] == student_id), None)
        if not student:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Student with ID {student_id} not found"
            )
        
        # Get teacher name
        teacher = MOCK_TEACHERS.get(teacher_id, {})
        teacher_name = teacher.get('name', '')
        
        # Generate template
        generator = SocialEnterpriseTemplateGenerator(
            student_id=student['admissionNumber'],
            student_name=student['name'],
            grade=student['grade'],
            school_name=student['schoolName'],
            county=student['county'],
            teacher_name=teacher_name
        )
        
        pdf_bytes = generator.generate_pdf()
        
        # Return as streaming response
        filename = f"SE_Template_{student['admissionNumber']}_{student['name'].replace(' ', '_')}.pdf"
        
        return StreamingResponse(
            iter([pdf_bytes]),
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating template: {str(e)}"
        )
