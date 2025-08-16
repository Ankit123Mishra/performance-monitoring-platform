export const alerts: Alert[] = [
  {
    id: 1,
    name: "HostOutOfMemory",
    status: "firing",
    instance_name: "node-exporter:9100",
    alert_message: "Node memory is filling up (< 25% left)",
    received_datetime: "2024-03-12T19:48:11.925Z",
  },
  {
    id: 2,
    name: "HostOutOfMemory",
    status: "resolved",
    instance_name: "node-exporter:9100",
    alert_message: "Node memory is filling up (< 25% left)",
    received_datetime: "2024-03-12T19:48:11.925Z",
  },
  {
    id: 3,
    name: "NodeDown",
    status: "firing",
    instance_name: "node-exporter:9100",
    alert_message: "Node Down",
    received_datetime: "2024-03-12T19:48:11.925Z",
  },
  {
    id: 4,
    name: "NodeDown",
    status: "firing",
    instance_name: "node-exporter:9100",
    alert_message: "Node Down",
    received_datetime: "2024-03-12T19:48:11.925Z",
  },
];
