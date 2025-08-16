from django.http import Http404, HttpResponse
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from servers.models import Server, Instance, Service
from servers.serializers import ServerSerializer, InstanceSerializer, ServiceSerializer

import json

# Create your views here.

class ServerList(APIView):
    """
    List all servers, or create a new server
    """
    def get(self, request):
        servers = Server.objects.all()
        serializer = ServerSerializer(instance=servers, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = ServerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ServerDetail(APIView):
    """
    Retrieve, update or delete a server.
    """
    def get_object(self, pk):
        try:
            return Server.objects.get(pk=pk)
        except Server.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        server = self.get_object(pk)
        serializer = ServerSerializer(server)
        return Response(serializer.data)

    def put(self, request, pk):
        server = self.get_object(pk)
        serializer = ServerSerializer(server, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        server = self.get_object(pk)
        if server.instances.count() > 0:
            return Response({"message": "Cannot delete server containing instances!"},
                            status=status.HTTP_400_BAD_REQUEST)
        server.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class InstanceList(APIView):
    """
    List all instances, or create a new instance.
    """
    def get(self, request, server_id):
        instances = Instance.objects.filter(server_id=server_id)
        serializer = InstanceSerializer(instance=instances, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request, server_id):
        serializer = InstanceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.validated_data['server_id'] = server_id
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class InstanceDetail(APIView):
    """
    Retrieve, update or delete a instance.
    """
    def get_object(self, server_id, instance_id):
        try:
            return Instance.objects.get(server_id=server_id, pk=instance_id)
        except Instance.DoesNotExist:
            raise Http404

    def get(self, request, server_id, instance_id):
        instance = self.get_object(server_id, instance_id)
        serializer = InstanceSerializer(instance)
        return Response(serializer.data)

    def put(self, request, server_id, instance_id):
        instance = self.get_object(server_id, instance_id)
        serializer = InstanceSerializer(instance, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, server_id, instance_id):
        instance = self.get_object(server_id, instance_id)
        if instance.services.count() > 0:
            return Response({"message": "Cannot delete server containing services!"},
                            status=status.HTTP_400_BAD_REQUEST)
        instance.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class ServiceList(APIView):
    """
    List all services, or create a new service.
    """
    def get(self, request, server_id, instance_id):
        services = Service.objects.filter(instance__server_id=server_id, instance_id=instance_id)
        serializer = ServiceSerializer(instance=services, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request, server_id, instance_id):
        serializer = ServiceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.validated_data['instance_id'] = instance_id
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ServiceDetail(APIView):
    """
    Retrieve, update or delete a instance.
    """
    def get_object(self, server_id, instance_id, service_id):
        try:
            return Service.objects.get(instance__server_id=server_id, instance_id=instance_id, pk=service_id)
        except Service.DoesNotExist:
            raise Http404

    def get(self, request, server_id, instance_id, service_id):
        service = self.get_object(server_id, instance_id, service_id)
        serializer = ServiceSerializer(service)
        return Response(serializer.data)

    def put(self, request, server_id, instance_id, service_id):
        service = self.get_object(server_id, instance_id, service_id)
        serializer = ServiceSerializer(service, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, server_id, instance_id, service_id):
        service = self.get_object(server_id, instance_id, service_id)
        service.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class PrometheusServiceDiscovery(APIView):
    def get(self, request, service_type):
        servers = Server.objects.all()
        response_data = []
        if service_type == "NODE_EXPORTER":
            for server in servers:
                response_data.append({
                    "targets": [server.exporter_url],
                    "labels": {
                        "server": server.name
                    }
                })
        else:
            services = Service.objects.filter(job_type=service_type)
            for service in services:
                response_data.append({
                    "targets": [service.service_url],
                    "labels": {
                        "cluster": service.instance.stack_name,
                        "server": service.instance.server.name
                    }
                })

        return HttpResponse(json.dumps(response_data), status=200, content_type="application/json")


