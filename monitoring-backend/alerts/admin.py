from django.contrib import admin

from alerts.models import Alert


# Register your models here.

@admin.register(Alert)
class AlertAdmin(admin.ModelAdmin):
    list_display = ('id', 'fingerprint', 'status', 'severity', 'alert_name',
                    'job', 'server', 'instance', 'service', 'timestamp', 'message')
