from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ExpenseViewSet, convert_currency

router = DefaultRouter()
router.register(r'expenses', ExpenseViewSet, basename='expense')

urlpatterns = [
    path('', include(router.urls)),
    path('currency/convert/', convert_currency, name='convert-currency'),
]
