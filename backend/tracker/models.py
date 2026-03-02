from django.db import models
from django.utils import timezone

# Create your models here.
class Category(models.Model):
    CATEGORY_TYPES=[
        ("income","Income"),
        ("expense","Expense"),
    ]
    name=models.CharField(max_length=100)
    type=models.CharField(max_length=10,choices=CATEGORY_TYPES)

    def __str__(self):
        return f"{self.name} - ({self.type})"
    


class Transaction(models.Model):
    TRANSACTION_TYPES=[
        ("income","Income"),
        ("expense","Expense")
    ]

    amount=models.DecimalField(max_digits=10,decimal_places=2)
    type=models.CharField(max_length=10,choices=TRANSACTION_TYPES)
    Category=models.ForeignKey(Category,on_delete=models.CASCADE)
    description=models.TextField(blank=True)
    date=models.DateField(default=timezone.now)

    def __str__(self):
        return f"{self.type} - {self.date}"
    