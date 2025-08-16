import {
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import Stat from "./Stat";
import { Visibility } from "@mui/icons-material";

interface InstanceCardProps {
  serverId: number;
  instance: Instance;
}

const InstanceCard: React.FC<InstanceCardProps> = ({ serverId, instance }) => {
  let servicesCnt = instance.services.length;
  let downServicesCnt = 0;
  instance.services.forEach((s) => {
    if (s.status === "down") {
      downServicesCnt += 1;
    }
  });
  const alertsCnt = 20;
  return (
    <Card sx={{ width: 340 }} variant={"outlined"}>
      <CardContent>
        <Typography variant="h6" component="div">
          {instance.name}
        </Typography>
        <Typography color="text.secondary" variant="body2" mt={1}>
          {instance.description ? instance.description : ""}
        </Typography>
        <Stack direction={"row"} spacing={1} mt={1}>
          <Typography variant="body2" color="text.secondary">
            Stack Name:{" "}
          </Typography>
          <Chip
            label={instance.stack_name}
            color={"info"}
            size={"small"}
            variant="outlined"
          />
        </Stack>
        <Stack direction={"row"} spacing={1} mt={1}>
          <Typography variant="body2" color="text.secondary">
            Domain Name:{" "}
          </Typography>
          <Chip
            label={instance.domain_name}
            color={"info"}
            size={"small"}
            variant="outlined"
          />
        </Stack>
        <Stack
          direction={"row"}
          mt={2}
          alignItems={"center"}
          justifyContent={"space-evenly"}
          spacing={2}
        >
          <Stat value={servicesCnt.toString()} label="Services" />
          <Stat
            value={downServicesCnt.toString()}
            label="Down"
            alertType={"error"}
          />
          <Stat
            value={alertsCnt.toString()}
            label="Alerts"
            alertType={"warning"}
          />
        </Stack>
        <Button
          sx={{
            width: "100%",
            marginTop: "20px",
          }}
          startIcon={<Visibility />}
          variant={"contained"}
          color={"success"}
          href={`/monitor/${serverId}/instance/${instance.id}`}
          disableRipple
        >
          View
        </Button>
      </CardContent>
    </Card>
  );
};

export default InstanceCard;
