from rest_framework import generics
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.urls import reverse

from .models import Product
from .serializers import ProductSerializer


class ProductListAPIView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class ProductDetailAPIView(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


@api_view(['GET'])
def api_root(request, format=None):
    return Response({
        'products': request.build_absolute_uri(reverse('product-list')),
        'product-detail': request.build_absolute_uri(reverse('product-detail', args=[1])).replace('/1/','/<id>/')
    })
