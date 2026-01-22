from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    email = models.EmailField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.email
class QuestionnaireResponse(models.Model):
    TREATMENT_PRIORITIES = [
        ('control', 'Gaining more control'),
        ('anxiety', 'Less performance anxiety'),
        ('discreet', 'Quick, easy & discreet'),
        ('doctors', 'Backed by real doctors'),
        ('all', 'All of the above'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='questionnaire')
    treatment_priority = models.CharField(max_length=20, choices=TREATMENT_PRIORITIES, blank=True, null=True)
    answers = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - {self.treatment_priority or 'questionnaire'}"