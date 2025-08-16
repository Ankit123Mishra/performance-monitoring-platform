import { DeleteOutlined, EditOutlined, Visibility } from "@mui/icons-material";
import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";

interface ServiceCardProps {
  service: Service;
  serverId: number;
  instanceId: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  serverId,
  instanceId,
}) => {
  let imgUrl =
    "https://newrelic.com/sites/default/files/styles/medium/public/quickstarts/images/icons/node-exporter--logo.png?itok=hjXEtBYg";
  if (service.job_type === "DJANGO_API") {
    imgUrl =
      "https://images.ctfassets.net/23aumh6u8s0i/6ubUHRD1qfolOVHxiBfjZ7/4e704f48dc5b0104d0c380fec1fe9b9e/django";
  } else if (service.job_type === "CADVISOR") {
    imgUrl = "https://netdata.cloud/img/cadvisor.png";
  }
  return (
    <Card
      variant={"outlined"}
      sx={{ display: "flex", width: "600px", height: "200px" }}
    >
      <CardMedia
        component="img"
        sx={{ width: 200 }}
        image={imgUrl}
        alt={service.name}
      />
      <CardContent>
        <Stack direction={"row"} spacing={1} justifyContent={"space-between"}>
          <Typography variant="h6">{service.name}</Typography>
        </Stack>
        <Typography variant="body2" color={"text.secondary"} mt={1}>
          {service.description}
        </Typography>
        <Stack direction={"row"} mt={1} spacing={1}>
          <Typography variant="body2" color="text.secondary">
            Job Type:{" "}
          </Typography>
          <Chip
            label={service.job_type}
            color={"primary"}
            size={"small"}
            variant="outlined"
          />
        </Stack>
        <Stack direction={"row"} mt={1} spacing={1}>
          <Typography variant="body2" color="text.secondary">
            Metrics URL:{" "}
          </Typography>
          <Chip
            label={service.service_url}
            color={"primary"}
            size={"small"}
            variant="outlined"
          />
        </Stack>
        <Button
          sx={{
            width: "350px",
            marginTop: "10px",
          }}
          startIcon={<Visibility />}
          variant={"contained"}
          color={"success"}
          href={`/monitor/${serverId}/instance/${instanceId}/service/${service.id}/dashboard`}
          disableRipple
        >
          View Dashboard
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
