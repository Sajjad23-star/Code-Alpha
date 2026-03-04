from django.core.management.base import BaseCommand
from api.models import Product

class Command(BaseCommand):
    help = 'Seeds the database with initial luxury products'

    def handle(self, *args, **kwargs):
        products = [
            {
                "name": "Aurelian Watch",
                "description": "Timeless elegance in 18k gold and obsidian leather.",
                "price": 4250.00,
                "stock_quantity": 5,
                "image_url": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800"
            },
            {
                "name": "Obsidian Wallet",
                "description": "Hand-crafted full-grain calfskin minimalism.",
                "price": 590.00,
                "stock_quantity": 12,
                "image_url": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800"
            },
            {
                "name": "Lunar Fragrance",
                "description": "Mystical scents of sandalwood and midnight bloom.",
                "price": 280.00,
                "stock_quantity": 25,
                "image_url": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800"
            },
            {
                "name": "Marble Tech Stand",
                "description": "Carrara marble base with hand-brushed gold.",
                "price": 850.00,
                "stock_quantity": 8,
                "image_url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
            }
        ]

        for p_data in products:
            Product.objects.get_or_create(
                name=p_data['name'],
                defaults=p_data
            )
        
        self.stdout.write(self.style.SUCCESS('Successfully seeded luxury products'))
