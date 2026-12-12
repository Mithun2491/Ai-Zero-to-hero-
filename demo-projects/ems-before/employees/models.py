from django.db import models


class Employee(models.Model):
    class Department(models.TextChoices):
        ENGINEERING = "Engineering", "Engineering"
        QA = "QA", "QA"
        DESIGN = "Design", "Design"
        SUPPORT = "Support", "Support"
        SALES = "Sales", "Sales"

    class Status(models.TextChoices):
        ACTIVE = "Active", "Active"
        ON_LEAVE = "On leave", "On leave"
        INACTIVE = "Inactive", "Inactive"

    name = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=40, choices=Department.choices)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    joined_on = models.DateField()

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return f"{self.name} ({self.department})"
