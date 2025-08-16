from rest_framework import serializers

from servers.models import Server, Instance, Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            'id',
            'name',
            'status',
            'description',
            'service_url',
            'job_type',
            'created_timestamp',
            'modified_timestamp'
        ]


class InstanceSerializer(serializers.ModelSerializer):
    services = ServiceSerializer(many=True, read_only=True)

    class Meta:
        model = Instance
        fields = [
            'id',
            'name',
            'description',
            'stack_name',
            'domain_name',
            'created_timestamp',
            'modified_timestamp',
            'services'
        ]


class ServerSerializer(serializers.ModelSerializer):
    instances = InstanceSerializer(many=True, read_only=True)

    class Meta:
        model = Server
        fields = [
            'id',
            'name',
            'description',
            'status',
            'created_timestamp',
            'modified_timestamp',
            'exporter_url',
            'instances'
        ]

