import { customAxios } from "../utils/customAxios";

const instanceService = {
  getAllInstances: async (serverId: number): Promise<Instance[]> => {
    const response = await customAxios.get(`/servers/${serverId}/instances`);
    const instances: Instance[] = response.data;

    return instances;
  },
  getInstanceById: async (
    serverId: number,
    instanceId: number
  ): Promise<Instance> => {
    const response = await customAxios.get(
      `/servers/${serverId}/instances/${instanceId}`
    );
    const instance: Instance = response.data;

    return instance;
  },
  addInstance: async (
    serverId: number,
    instance: Instance
  ): Promise<Instance> => {
    const response = await customAxios.post(
      `/servers/${serverId}/instances`,
      instance
    );
    const createdInstance: Instance = response.data;

    return createdInstance;
  },
  updateInstance: async (
    serverId: number,
    instance: Instance
  ): Promise<Instance> => {
    const response = await customAxios.put(
      `/servers/${serverId}/instances/${instance.id}`,
      instance
    );
    const updatedInstance: Instance = response.data;

    return updatedInstance;
  },
  deleteInstance: async (
    serverId: number,
    instanceId: number
  ): Promise<void> => {
    const response = await customAxios.delete(
      `/servers/${serverId}/instances/${instanceId}`
    );
  },
};

export default instanceService;
