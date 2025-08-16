from django.http import HttpResponse
from django.shortcuts import render
from rest_framework.views import APIView

from alerts.models import Alert
from servers.models import Service, Server


# Create your views here.


class AlertReceiverView(APIView):
    def post(self, request):
        alert_message = request.data
        print(alert_message)
        alerts = alert_message["alerts"]
        for alert_data in alerts:
            alertname = alert_data["labels"]["alertname"]
            alert = Alert(
                alert_name=alert_data["labels"]["alertname"],
                job=alert_data["labels"]["job"],
                service=alert_data["labels"]["instance"],
                server=alert_data["labels"]["server"],
                instance=alert_data["labels"].get("cluster"),
                fingerprint=alert_data["fingerprint"],
                status=alert_data["status"],
                severity=alert_data["labels"]["severity"],
                message=alert_data["annotations"]["description"],
            )
            if alert.alert_name == "NodeDown":
                if alert.job == "node-exporter":
                    server = Server.objects.filter(
                        name=alert.server, exporter_url=alert.service
                    )[0]
                    if alert.status == "firing":
                        server.status = "down"
                    else:
                        server.status = "up"
                    server.save()
                elif alert.job == "django-prometheus":
                    service = Service.objects.filter(
                        instance__server__name=alert.server,
                        service_url=alert.service,
                        job_type="DJANGO_API",
                        instance__stack_name=alert.instance,
                    )[0]
                    if alert.status == "firing":
                        service.status = "down"
                    else:
                        service.status = "up"
                    service.save()
                elif alert.job == "cadvisor":
                    service = Service.objects.filter(
                        service_url=alert.service,
                        job_type="CADVISOR",
                        instance__stack_name=alert.instance,
                        instance__server__name=alert.server,
                    )[0]
                    if alert.status == "firing":
                        service.status = "down"
                    else:
                        service.status = "up"
                    service.save()
            alert.save()

        return HttpResponse(status=200, content_type="application/json")
