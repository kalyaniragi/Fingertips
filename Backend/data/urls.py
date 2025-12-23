from django.urls import path

from .models import Order
from .views import (

    CategoryListAPIView,
    ProductByCategoryAPIView,
    CreateOrderAPIView, OrderDetailAPIView
)
urlpatterns = [
    path('categories/', CategoryListAPIView.as_view(), name='category-list'),
    path('product/', ProductByCategoryAPIView.as_view(), name='products-by-category'),
    path("orders/", CreateOrderAPIView.as_view(),name='orders'),
    path("orders/<int:pk>/", OrderDetailAPIView.as_view(),name='order-detail'),
]
