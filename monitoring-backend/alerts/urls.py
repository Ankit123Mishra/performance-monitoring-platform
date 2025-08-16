from django.urls import path

from alerts.views import AlertReceiverView

urlpatterns = [
    path('', AlertReceiverView.as_view(), name='alert-webhook'),
]