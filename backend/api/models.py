from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=255)
    image = models.CharField(max_length=255, blank=True)
    description = models.TextField(blank=True)
    brand = models.CharField(max_length=100, blank=True)
    category = models.CharField(max_length=100, blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    countInStock = models.IntegerField(default=0)
    rating = models.FloatField(default=0)
    numReviews = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.name} ({self.brand})"
