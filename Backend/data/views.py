from rest_framework.views import APIView
from rest_framework.response import Response
from django.db import transaction
from .models import Order,OrderItem,Product,Category
from .utils import calculate_total
from rest_framework import status




class CategoryListAPIView(APIView):
    def get(self,request):
        categories = Category.objects.all()

        data = []
        for c in categories:
            data.append({
                "id": c.id,
                "name": c.name,
                #"description": c.description
            })
        return Response(data,status=status.HTTP_200_OK)


# Create your views here.
class ProductByCategoryAPIView(APIView):
    def get(self,request):
        category_id = request.GET.get('category_id')

        products = Product.objects.filter(category_id=category_id)

        data = []
        for p in products:
            data.append({
                "id": p.id,
                "name": p.name,
                #"description": p.description,
                "price": p.price
            })
        return Response(data,status=status.HTTP_200_OK)

class CreateOrderAPIView(APIView):
    def post(self,request):
        items = request.data.get('items')

        if not items:
            return Response(
                {"error": "No items provided."},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            with transaction.atomic():

                grand_total = 0
                order = Order.objects.create(grand_total = 0)

                for item in items:
                    product_id = item.get('product_id')
                    quantity = item.get('quantity')

                    if not quantity or quantity <= 0:
                        return Response(
                            {"error": " Quantity must be greater than zero."},
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    try:
                        product = Product.objects.get(id=product_id)
                    except Product.DoesNotExist:
                        return Response(
                            {"error": f"Product {product_id} does not exist."},
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    total = calculate_total(product.price,quantity)
                    grand_total = grand_total + total

                    OrderItem.objects.create(
                        order = order,
                        product = product,
                        quantity = quantity,
                        total = total

                    )
            order.grand_total = grand_total
            order.save()

            return Response({
                "message": "Order created successfully.",
                "order_id": order.id,
                "grand_total": grand_total,
            },status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class OrderDetailAPIView(APIView):
    def get(self, request, pk):
        try:
            order = Order.objects.get(id=pk)
        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        items = OrderItem.objects.filter(order=order)

        data = {
            "order_id": order.id,
            "grand_total": order.grand_total,
            "items": []
        }

        for item in items:
            data["items"].append({
                "name": item.product.name,
                "rate": item.product.price,
                "quantity": item.quantity,
                "total": item.total
            })

        return Response(data, status=status.HTTP_200_OK)
