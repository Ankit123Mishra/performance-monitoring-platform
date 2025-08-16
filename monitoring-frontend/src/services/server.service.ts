import { customAxios } from "../utils/customAxios";

const serverService = {
  getAllServers: async (): Promise<Server[]> => {
    const response = await customAxios.get("/servers/");
    const servers: Server[] = response.data;

    return servers;
  },
  getServerById: async (serverId: number): Promise<Server> => {
    const response = await customAxios.get(`/servers/${serverId}`);
    const server: Server = response.data;

    return server;
  },
  addServer: async (server: Server): Promise<Server> => {
    const response = await customAxios.post(`/servers/`, server);
    const createdServer: Server = response.data;

    return createdServer;
  },
  updateServer: async (server: Server): Promise<Server> => {
    const response = await customAxios.put(`/servers/${server.id}`, server);
    const updatedServer: Server = response.data;

    return updatedServer;
  },
  deleteServer: async (serverId: number): Promise<void> => {
    const response = await customAxios.delete(`/servers/${serverId}`);
  },
};

export default serverService;
