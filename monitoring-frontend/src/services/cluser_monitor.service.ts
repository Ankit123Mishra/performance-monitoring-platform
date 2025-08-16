import { customAxios } from "../utils/customAxios";

const clusterMonitorService = {
  getAllServices: async (
    serverId: number,
    instanceId: number
  ): Promise<Service[]> => {
    const response = await customAxios.get(
      `/servers/${serverId}/instances/${instanceId}/services`
    );
    const services: Service[] = response.data;

    return services;
  },
  getServiceById: async (
    serverId: number,
    instanceId: number,
    serviceId: number
  ): Promise<Service> => {
    const response = await customAxios.get(
      `/servers/${serverId}/instances/${instanceId}/services/${serviceId}`
    );
    const service: Service = response.data;

    return service;
  },
  addService: async (
    serverId: number,
    instanceId: number,
    service: Service
  ): Promise<Service> => {
    const response = await customAxios.post(
      `/servers/${serverId}/instances/${instanceId}/services`,
      service
    );
    const createdService: Service = response.data;

    return createdService;
  },
  updateService: async (
    serverId: number,
    instanceId: number,
    service: Service
  ): Promise<Service> => {
    const response = await customAxios.put(
      `/servers/${serverId}/instances/${instanceId}/services/${service.id}`,
      service
    );
    const updatedService: Service = response.data;

    return updatedService;
  },
  deleteService: async (
    serverId: number,
    instanceId: number,
    serviceId: number
  ): Promise<void> => {
    const response = await customAxios.delete(
      `/servers/${serverId}/instances/${instanceId}/services/${serviceId}`
    );
  },
};

export default clusterMonitorService;
