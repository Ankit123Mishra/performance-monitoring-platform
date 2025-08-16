from django.db import models

# Create your models here.


class Alert(models.Model):
    alert_name = models.CharField(max_length=100)
    server = models.CharField(max_length=200)
    job = models.CharField(max_length=100)
    instance = models.CharField(max_length=200, null=True)
    service = models.CharField(max_length=200)
    timestamp = models.DateTimeField(auto_now_add=True)
    fingerprint = models.CharField(max_length=50)
    message = models.TextField()
    severity = models.CharField(max_length=30)
    status = models.CharField(max_length=30)
