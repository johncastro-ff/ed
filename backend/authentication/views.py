from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer, LoginSerializer, UserSerializer, QuestionnaireSerializer
from .models import User, QuestionnaireResponse

@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def login(request):
    print(f"Login attempt - received data: {request.data}")
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }, status=status.HTTP_200_OK)
    print(f"Login validation errors: {serializer.errors}")
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def user_detail(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Not authenticated'}, status=status.HTTP_401_UNAUTHORIZED)
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

@api_view(['GET', 'POST', 'PUT'])
def questionnaire(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Not authenticated'}, status=status.HTTP_401_UNAUTHORIZED)
    
    if request.method == 'GET':
        try:
            q = QuestionnaireResponse.objects.get(user=request.user)
            serializer = QuestionnaireSerializer(q)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except QuestionnaireResponse.DoesNotExist:
            return Response({'message': 'No questionnaire response found'}, status=status.HTTP_404_NOT_FOUND)
    
    elif request.method in ['POST', 'PUT']:
        try:
            q = QuestionnaireResponse.objects.get(user=request.user)
            serializer = QuestionnaireSerializer(q, data=request.data, partial=True)
        except QuestionnaireResponse.DoesNotExist:
            serializer = QuestionnaireSerializer(data=request.data)
        
        if serializer.is_valid():
            instance = serializer.save(user=request.user)
            return Response(QuestionnaireSerializer(instance).data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
