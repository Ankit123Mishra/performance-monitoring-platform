interface Server {
  id?: number;
  name: string;
  status: "up" | "down";
  description?: string;
  exporter_url: string;
  instances: Array<Instance>;
  created_timestamp?: string;
  modified_timestamp?: string;
}

interface AlertingServer extends Server {
  alertsCnt: number;
}
