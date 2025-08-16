interface Service {
  id?: number;
  name: string;
  description?: string;
  status: "up" | "down";
  job_type: "DJANGO_API" | "CADVISOR" | "DOCKER_CONTAINER";
  service_url: string;
  created_timestamp?: string;
  modified_timestamp?: string;
}
