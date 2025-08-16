from django.db import models

# Create your models here.


class Server(models.Model):
    name = models.CharField(unique=True, max_length=200)
    description = models.TextField(blank=True, null=True)
    exporter_url = models.CharField(max_length=500)
    created_timestamp = models.DateTimeField(auto_now=True)
    modified_timestamp = models.DateTimeField(auto_now=True)
    status = models.CharField(choices=(('up', 'UP'), ('down', 'DOWN')), default='up', max_length=40)


class Instance(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    stack_name = models.CharField(unique=True, max_length=200)
    domain_name = models.CharField(max_length=500)
    server = models.ForeignKey(Server, on_delete=models.CASCADE, related_name='instances')
    created_timestamp = models.DateTimeField(auto_now=True)
    modified_timestamp = models.DateTimeField(auto_now=True)


class Service(models.Model):
    JOB_TYPES = (
        ('DJANGO_API', 'Django API'),
        ('CADVISOR', 'cAdvisor'),
        ('DOCKER_CONTAINER', 'Docker Container')
    )
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    job_type = models.CharField(max_length=100, choices=JOB_TYPES, default=JOB_TYPES[2])
    service_url = models.CharField(max_length=500)
    instance = models.ForeignKey(Instance, on_delete=models.CASCADE, related_name='services')
    created_timestamp = models.DateTimeField(auto_now=True)
    modified_timestamp = models.DateTimeField(auto_now=True)
    status = models.CharField(choices=(('up', 'UP'), ('down', 'DOWN')), default='up', max_length=40)

