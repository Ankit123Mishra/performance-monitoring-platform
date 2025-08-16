interface Instance {
  id?: number;
  name: string;
  description?: string;
  stack_name: string;
  domain_name: string;
  services: Array<Service>;
  created_timestamp?: string;
  modified_timestamp?: string;
}
