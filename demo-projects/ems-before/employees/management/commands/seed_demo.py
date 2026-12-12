from datetime import date

from django.core.management.base import BaseCommand

from employees.models import Employee

SEED = [
    ("Asha Menon", "asha@northstar.example", "Engineering", "Active", date(2023, 4, 12)),
    ("Rahul Verma", "rahul@northstar.example", "QA", "On leave", date(2022, 11, 2)),
    ("Priya Nair", "priya@northstar.example", "Engineering", "Active", date(2024, 1, 22)),
    ("Kabir Singh", "kabir@northstar.example", "Support", "Active", date(2021, 7, 30)),
    ("Meera Iyer", "meera@northstar.example", "Design", "Active", date(2023, 9, 5)),
    ("Joel Mathew", "joel@northstar.example", "Sales", "Inactive", date(2020, 2, 18)),
    ("Sara Khan", "sara@northstar.example", "QA", "Active", date(2024, 6, 1)),
    ("Dev Patel", "dev@northstar.example", "Engineering", "On leave", date(2022, 3, 14)),
]


class Command(BaseCommand):
    help = "Load the fictional Northstar Technologies demo employees."

    def handle(self, *args, **options):
        created = 0
        for name, email, dept, status, joined in SEED:
            _, was_created = Employee.objects.get_or_create(
                email=email,
                defaults={
                    "name": name,
                    "department": dept,
                    "status": status,
                    "joined_on": joined,
                },
            )
            created += int(was_created)
        self.stdout.write(self.style.SUCCESS(f"Seeded {created} employees."))
