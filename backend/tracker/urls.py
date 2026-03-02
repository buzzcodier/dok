from django.urls import path,include
from .views import CategoryViewSet,TransactionViewSet
from rest_framework.routers import DefaultRouter


router =DefaultRouter()
router.register(r"categories",CategoryViewSet)
router.register(r"transactions",TransactionViewSet)

urlpatterns = [
    path("",include(router.urls))
]
