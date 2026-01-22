from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import register, login, user_detail, questionnaire

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('user/', user_detail, name='user_detail'),
    path('questionnaire/', questionnaire, name='questionnaire'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
