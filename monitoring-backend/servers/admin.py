from django.contrib import admin

from servers.models import Server, Instance, Service


# Register your models here.

@admin.register(Server)
class ServerAdmin(admin.ModelAdmin):
    list_display = ('name', 'description', 'exporter_url', 'created_timestamp', 'modified_timestamp')


@admin.register(Instance)
class InstanceAdmin(admin.ModelAdmin):
    list_display = ('stack_name', 'domain_name', 'get_server_name', 'created_timestamp', 'modified_timestamp')

    def get_server_name(self, obj):
        return obj.server.name
    get_server_name.short_description = 'Server Name'


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('name', 'description', 'job_type', 'service_url', 'get_instance_name', 'created_timestamp',
                    'modified_timestamp')

    def get_instance_name(self, obj):
        return obj.instance.stack_name
    get_instance_name.short_description = 'Instance Stack Name'
