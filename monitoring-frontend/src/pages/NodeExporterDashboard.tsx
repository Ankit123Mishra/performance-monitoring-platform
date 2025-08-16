import { ArrowBackIosNew } from "@mui/icons-material";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { servers as dummyServers } from "../data/Servers";

const NodeExporterDashboard = () => {
  const { id } = useParams();
  const [server, setServer] = useState<Server>();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchServer = (serverId: number) => {
      try {
        setLoading(true);
        const data = dummyServers.find((s) => s.id === serverId);
        setServer(data);
      } catch (ex) {
      } finally {
        setLoading(false);
      }
    };
    const serverId = Number(id);
    fetchServer(serverId);
  }, [server]);

  return (
    <Box mt={1}>
      <Stack
        p={1}
        direction={"row"}
        sx={{
          border: "1px ridge #C3ACD0",
          borderRadius: "10px",
        }}
        justifyContent={"space-between"}
      >
        <Typography variant={"h5"}>
          Node Exporter: {server?.exporter_url}
          <Chip
            label={`Status: ${server?.status}`}
            variant="outlined"
            color={`success`}
            sx={{
              fontSize: "14px",
              fontWeight: "600",
              marginLeft: "8px",
            }}
          />
        </Typography>
        <Stack direction={"row"} justifyContent={"flex-end"} spacing={1}>
          <Button
            variant={"outlined"}
            color={"secondary"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<ArrowBackIosNew />}
            href={`/monitor/${server?.id}`}
            disableRipple
          >
            Back
          </Button>
        </Stack>
      </Stack>

      <Box mt={2} m={1}>
        <iframe
          src={`http://localhost:3032/d/rYdddlPWk/node-exporter-full?orgId=1&refresh=1m&var-datasource=default&var-job=node-exporter&var-node=${"node-exporter"}%3A9100&var-diskdevices=%5Ba-z%5D%2B%7Cnvme%5B0-9%5D%2Bn%5B0-9%5D%2B%7Cmmcblk%5B0-9%5D%2B&from=1712604421870&to=1712690821871&theme=light&kiosk`}
          height={"1000px"}
          width={"100%"}
        />
      </Box>
    </Box>
  );
};

export default NodeExporterDashboard;
