from django.shortcuts import render
from .models import Category,Transaction
from .serializers import CategorySerializer,TransactionSerializer
from rest_framework import viewsets
# Create your views here.

class CategoryViewSet(viewsets.ModelViewSet):
    queryset=Category.objects.all()
    serializer_class=CategorySerializer

class TransactionViewSet(viewsets.ModelViewSet):
    queryset=Transaction.objects.all().order_by('-date')
    serializer_class=TransactionSerializer
    