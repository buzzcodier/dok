from django.contrib import admin
from .models import Category,Transaction
from django.urls import path,include

# Register your models here.
admin.site.register(Category)
admin.site.register(Transaction)