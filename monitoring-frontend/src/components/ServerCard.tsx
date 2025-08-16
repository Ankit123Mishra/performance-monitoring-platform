import { MonitorHeart } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import Stat from "./Stat";

interface ServerCardProps {
  server: AlertingServer;
}

const ServerCard: React.FC<ServerCardProps> = ({ server }) => {
  let servicesCnt = 0;
  server.instances.forEach(
    (instance) => (servicesCnt += instance.services.length)
  );
  return (
    <Card
      variant={"outlined"}
      sx={{
        width: 360,
        border: `1px ridge ${server.status === "down" && "red"}`,
      }}
    >
      <CardContent>
        <Box sx={{ p: 1 }}>
          <Stack
            direction={"row"}
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h5" component="div">
              {server.name}{" "}
            </Typography>
            <Chip
              label={`Status: ${
                server.status ? server.status.toLocaleUpperCase() : "UNKNOWN"
              }`}
              variant="outlined"
              color={`${
                server.status === "up"
                  ? "success"
                  : server.status === "down"
                  ? "error"
                  : "default"
              }`}
              sx={{
                fontSize: "14px",
              }}
            />
          </Stack>
        </Box>
        <Divider>
          <Chip
            label={"Details"}
            color={"secondary"}
            variant={"outlined"}
            size={"small"}
          />
        </Divider>
        <Box sx={{ p: 1 }}>
          <Typography color="text.secondary" variant="body2" mt={1}>
            {server.description ? server.description : ""}
          </Typography>
          <Stack
            direction={"row"}
            mt={server.description ? 1 : 4.5}
            spacing={1}
          >
            <Typography variant="subtitle2" color={"GrayText"}>
              Exporter URL:
            </Typography>
            <Chip
              label={server.exporter_url}
              size={"small"}
              variant="outlined"
              color={"info"}
            />
          </Stack>
        </Box>
        <Stack
          direction={"row"}
          justifyContent="space-evenly"
          alignItems="center"
          p={1}
        >
          <Stat
            value={server.instances.length.toString()}
            label="Instances"
            alertType={"info"}
          />
          <Stat
            value={servicesCnt.toString()}
            label="Services"
            alertType={"info"}
          />
          <Stat
            value={server.alertsCnt.toString()}
            label="Alerts"
            alertType={"warning"}
          />
        </Stack>
        <Button
          sx={{
            width: "100%",
            marginTop: "10px",
          }}
          startIcon={<MonitorHeart />}
          variant={"contained"}
          color={"success"}
          href={`/monitor/${server.id}`}
        >
          Monitor
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServerCard;
