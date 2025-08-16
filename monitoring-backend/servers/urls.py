from django.urls import path

from servers.views import ServerList, ServerDetail, InstanceList, InstanceDetail, ServiceList, ServiceDetail, \
    PrometheusServiceDiscovery

urlpatterns = [
    path('', ServerList.as_view()),
    path('<int:pk>', ServerDetail.as_view()),
    path('<int:server_id>/instances', InstanceList.as_view()),
    path('<int:server_id>/instances/<int:instance_id>', InstanceDetail.as_view()),
    path('<int:server_id>/instances/<int:instance_id>/services', ServiceList.as_view()),
    path('<int:server_id>/instances/<int:instance_id>/services/<int:service_id>', ServiceDetail.as_view()),
    path('prometheus/<str:service_type>', PrometheusServiceDiscovery.as_view())
]