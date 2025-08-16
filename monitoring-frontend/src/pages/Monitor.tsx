import { Box, Button, Grid, Skeleton, Stack, Typography } from "@mui/material";
import ServerCard from "../components/ServerCard";
import { AddCircleOutline, RefreshOutlined } from "@mui/icons-material";
import { useEffect, useState } from "react";
import ServerFormDialog from "../components/ServerFormDialog";

import serverService from "../services/server.service";
import ContentPlaceholder from "../components/ContentPlaceholder";

const Monitor = () => {
  const [servers, setServers] = useState<AlertingServer[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [open, setOpen] = useState(false);

  const toggleDialog = () => {
    setOpen((prev) => !prev);
  };

  const fetchServers = async () => {
    try {
      setLoading(true);
      const data = await serverService.getAllServers();
      const processedData: AlertingServer[] = [];
      data.forEach((s) => {
        processedData.push({
          ...s,
          alertsCnt: 45,
        });
      });
      setServers(processedData);
    } catch (ex) {
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 400);
    }
  };

  useEffect(() => {
    fetchServers();
  }, []);

  const onRefresh = () => {
    fetchServers();
  };

  const onServerUpserted = (server: Server) => {
    setServers((prev) => {
      return [
        ...prev,
        {
          ...server,
          alertsCnt: 0,
        },
      ];
    });
  };

  return (
    <Box m={1}>
      <Stack p={1} direction={"row"} justifyContent={"space-between"}>
        <Typography variant={"h4"}>Monitor Servers</Typography>
        {servers.length > 0 && (
          <Stack direction={"row"} spacing={2} justifyContent={"flex-end"}>
            <Button
              variant={"contained"}
              color={"secondary"}
              sx={{
                borderRadius: "20px",
              }}
              startIcon={<RefreshOutlined />}
              disableRipple
              onClick={onRefresh}
            >
              Refresh
            </Button>
            <Button
              variant={"contained"}
              color={"success"}
              sx={{
                borderRadius: "20px",
              }}
              startIcon={<AddCircleOutline />}
              disableRipple
              onClick={toggleDialog}
            >
              Add Server
            </Button>
          </Stack>
        )}
      </Stack>
      {servers.length === 0 && (
        <ContentPlaceholder>
          <Stack
            direction={"column"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <Typography
              variant={"caption"}
              sx={{ fontSize: 18, color: "#6c757d" }}
            >
              Add a new server to get started!
            </Typography>
            <Button
              variant={"contained"}
              color={"success"}
              startIcon={<AddCircleOutline />}
              disableRipple
              onClick={toggleDialog}
              sx={{
                width: "75%",
              }}
            >
              Add Server
            </Button>
          </Stack>
        </ContentPlaceholder>
      )}
      {loading && (
        <Stack spacing={1} width={360} height={320} m={2}>
          <Stack direction={"row"} spacing={20}>
            <Skeleton width="25%">
              <Typography>.</Typography>
            </Skeleton>
            <Skeleton variant="rounded" width="30%" />
          </Stack>
          <Skeleton variant="rectangular" width="100%" height={300} />
        </Stack>
      )}
      {!loading && (
        <Grid container pt={1} spacing={2}>
          {servers.map((server) => {
            return (
              <Grid item key={server.id}>
                <ServerCard server={server} />
              </Grid>
            );
          })}
        </Grid>
      )}
      <ServerFormDialog
        open={open}
        onClose={toggleDialog}
        onServerUpsert={onServerUpserted}
      />
    </Box>
  );
};

export default Monitor;
