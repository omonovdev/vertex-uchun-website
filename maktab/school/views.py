from django.http import JsonResponse

from .models import Student, Teacher


def photo_url(request, photo):
    return request.build_absolute_uri(photo.url) if photo else None


def teacher_list(request):
    teachers = [
        {
            'id': t.id,
            'name': str(t),
            'subject': t.subject,
            'photo': photo_url(request, t.photo),
        }
        for t in Teacher.objects.all()
    ]
    return JsonResponse({'teachers': teachers})


def student_list(request):
    students = [
        {
            'id': s.id,
            'name': str(s),
            'grade': s.grade,
            'teacher': str(s.teacher) if s.teacher else None,
            'photo': photo_url(request, s.photo),
        }
        for s in Student.objects.select_related('teacher')
    ]
    return JsonResponse({'students': students})
