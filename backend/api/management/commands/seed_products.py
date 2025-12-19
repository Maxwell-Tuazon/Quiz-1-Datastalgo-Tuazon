import json
from pathlib import Path
from decimal import Decimal

from django.core.management.base import BaseCommand

from api.models import Product


class Command(BaseCommand):
    help = 'Seed the database with product data from seed_products.json'

    def handle(self, *args, **options):
        base = Path(__file__).resolve().parents[3]  # backend/api/management/commands -> backend
        seed_file = base / 'api' / 'seed_products.json'
        if not seed_file.exists():
            self.stdout.write(self.style.ERROR(f"Seed file not found: {seed_file}"))
            return

        data = json.loads(seed_file.read_text(encoding='utf-8'))
        created = 0
        for item in data:
            obj, created_flag = Product.objects.update_or_create(
                name=item.get('name', '')[:255],
                defaults={
                    'image': item.get('image', ''),
                    'description': item.get('description', ''),
                    'brand': item.get('brand', ''),
                    'category': item.get('category', ''),
                    'price': Decimal(str(item.get('price', 0))) if item.get('price') is not None else Decimal('0'),
                    'countInStock': int(item.get('countInStock', 0)),
                    'rating': float(item.get('rating', 0)),
                    'numReviews': int(item.get('numReviews', 0)),
                }
            )
            if created_flag:
                created += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded products. New records created: {created}"))
