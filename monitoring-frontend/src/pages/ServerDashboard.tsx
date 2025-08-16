import {
  AddCircleOutline,
  ArrowBackIosNew,
  DeleteOutline,
  EditOutlined,
  GppMaybe,
  Visibility,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import InstanceCard from "../components/InstanceCard";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ServerFormDialog from "../components/ServerFormDialog";
import serverService from "../services/server.service";
import ConfirmDialog from "../components/ConfirmDialog";
import { useNavigate } from "react-router-dom";
import InstanceFormDialog from "../components/InstanceFormDialog";
import ContentPlaceholder from "../components/ContentPlaceholder";

const ServerDashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [server, setServer] = useState<Server>();
  const [loading, setLoading] = useState<boolean>(false);
  const [servicesStats, setServicesStats] = useState({
    servicesCnt: 0,
    upServicesCnt: 0,
    downServicesCnt: 0,
  });
  const [editServer, setEditServer] = useState<boolean>(false);
  const [addingInstance, setAddingInstance] = useState<boolean>(false);
  const [deletingServer, setDeletingServer] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchServer = async (serverId: number) => {
      try {
        setLoading(true);
        const data = await serverService.getServerById(serverId);
        setServer(data);
        let servicesCnt = 0;
        let upServicesCnt = 0;
        let downServicesCnt = 0;
        data?.instances.forEach((i) => {
          servicesCnt += i.services.length;
          i.services.forEach((s) => {
            if (s.status === "up") {
              upServicesCnt += 1;
            } else if (s.status === "down") {
              downServicesCnt += 1;
            }
          });
          setServicesStats({
            servicesCnt,
            upServicesCnt,
            downServicesCnt,
          });
        });
      } catch (ex) {
      } finally {
        setLoading(false);
      }
    };
    const serverId = Number(id);
    fetchServer(serverId);
  }, []);

  const toggleUpsertDialog = () => {
    setEditServer((prev) => !prev);
  };

  const toggleInstanceDialog = () => {
    setAddingInstance((prev) => !prev);
  };

  const onServerUpserted = (server: Server) => {
    setServer(server);
  };

  const onInstanceUpserted = (instance: Instance) => {
    if (server) {
      const updatedServer = server;
      updatedServer.instances.push(instance);
    }
  };

  const onDeleteServer = (agreed: boolean) => {
    if (!agreed) {
      setDeletingServer(false);
      setError(undefined);
      return;
    }
    if (server && server.id) {
      serverService
        .deleteServer(server.id)
        .then(() => {
          navigate("/monitor");
        })
        .catch((ex) => {
          setError("Could not delete server!");
        });
    }
  };

  return (
    <Box m={1}>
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
          Server: {server?.name}
          <Chip
            label={`Status: UP`}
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
            href={"/monitor"}
            disableRipple
          >
            Back
          </Button>
          <Button
            variant={"outlined"}
            color={"secondary"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<EditOutlined />}
            disableRipple
            onClick={toggleUpsertDialog}
          >
            Edit Details
          </Button>
          <Button
            variant={"outlined"}
            color={"secondary"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<AddCircleOutline />}
            disableRipple
            onClick={toggleInstanceDialog}
          >
            Add Instance
          </Button>
          <Button
            variant={"outlined"}
            color={"error"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<DeleteOutline />}
            disableRipple
            onClick={() => setDeletingServer(true)}
          >
            Delete
          </Button>
        </Stack>
      </Stack>
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Stack p={1} direction={"column"}>
          <Typography variant="body1">{server?.description}</Typography>
          <Stack direction={"row"} mt={server?.description ? 1 : 5} spacing={1}>
            <Typography variant="subtitle2" color={"GrayText"}>
              Exporter URL:
            </Typography>
            <Chip
              label={server?.exporter_url}
              size={"small"}
              variant="outlined"
              color={"info"}
            />
          </Stack>
        </Stack>
        <Button
          sx={{
            height: "40px",
            margin: "15px",
          }}
          startIcon={<Visibility />}
          variant={"contained"}
          color={"success"}
          href="/monitor/1/node-exporter/dashboard"
          disableRipple
        >
          Node Exporter Dashboard
        </Button>
      </Stack>
      <Grid container mt={2} spacing={2}>
        <Grid item>
          <Card
            variant={"elevation"}
            elevation={8}
            sx={{ minWidth: "250px", bgcolor: "#4D4C7D", color: "whitesmoke" }}
          >
            <CardContent>
              <Box>
                <Typography variant="h5">Instances</Typography>
                <Stack
                  direction={"column"}
                  mt={1}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <Typography variant="h3" mb={-1}>
                    {server?.instances.length}
                  </Typography>
                  <Typography variant="subtitle1">Registered</Typography>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item>
          <Card
            variant={"elevation"}
            elevation={8}
            sx={{ minWidth: "250px", bgcolor: "#4D4C7D", color: "whitesmoke" }}
          >
            <CardContent>
              <Box>
                <Typography variant="h5">Services</Typography>
                <Stack
                  direction={"column"}
                  mt={1}
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h4" mb={-1}>
                    {servicesStats.servicesCnt}
                  </Typography>
                  <Typography variant="subtitle1">Registered</Typography>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <Stack
                    direction={"column"}
                    mt={1}
                    p={1}
                    sx={{
                      minWidth: "80px",
                    }}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <Typography variant="h4" mb={-1}>
                      {servicesStats.upServicesCnt}
                    </Typography>
                    <Typography variant="subtitle1">UP</Typography>
                  </Stack>
                  <Stack
                    direction={"column"}
                    mt={1}
                    p={1}
                    sx={{
                      position: "relative",
                      border: "1px solid red",
                      minWidth: "80px",
                    }}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <GppMaybe
                      sx={{
                        position: "absolute",
                        right: "-10px",
                        top: "-5px",
                      }}
                      color={"error"}
                    />
                    <Typography variant="h4" mb={-1}>
                      {servicesStats.downServicesCnt}
                    </Typography>
                    <Typography variant="subtitle1">DOWN</Typography>
                  </Stack>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item>
          <Card
            variant={"elevation"}
            elevation={8}
            sx={{ minWidth: "250px", bgcolor: "#4D4C7D", color: "whitesmoke" }}
          >
            <CardContent>
              <Box>
                <Typography variant="h5">Alerts</Typography>
                <Stack
                  direction={"column"}
                  mt={1}
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h4" mb={-1}>
                    45
                  </Typography>
                  <Typography variant="subtitle1">Received</Typography>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <Stack
                    direction={"column"}
                    mt={1}
                    p={1}
                    sx={{
                      minWidth: "80px",
                    }}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <Typography variant="h4" mb={-1}>
                      40
                    </Typography>
                    <Typography variant="subtitle1">Resolved</Typography>
                  </Stack>
                  <Stack
                    direction={"column"}
                    mt={1}
                    p={1}
                    sx={{
                      position: "relative",
                      border: "1px solid red",
                      minWidth: "80px",
                    }}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <GppMaybe
                      sx={{
                        position: "absolute",
                        right: "-10px",
                        top: "-5px",
                      }}
                      color={"error"}
                    />
                    <Typography variant="h4" mb={-1}>
                      5
                    </Typography>
                    <Typography variant="subtitle1">Active</Typography>
                  </Stack>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card
            variant={"elevation"}
            elevation={8}
            sx={{ minWidth: "250px", bgcolor: "#4D4C7D", color: "whitesmoke" }}
          >
            <CardContent>
              <Box>
                <Typography variant="h5">Frequent Alerts</Typography>
                <Stack direction={"column"} mt={3}>
                  <Stack direction={"row"} justifyContent={"space-between"}>
                    <Typography variant="subtitle1">NODE_DOWN</Typography>
                    <Typography variant="h6">5</Typography>
                  </Stack>
                  <Divider
                    variant={"fullWidth"}
                    sx={{
                      borderColor: "white",
                    }}
                  />
                  <Stack direction={"row"} justifyContent={"space-between"}>
                    <Typography variant="subtitle1">
                      HOST_OUT_OF_MEMORY
                    </Typography>
                    <Typography variant="h6">3</Typography>
                  </Stack>
                  <Divider
                    variant={"fullWidth"}
                    sx={{
                      borderColor: "white",
                    }}
                  />
                  <Stack direction={"row"} justifyContent={"space-between"}>
                    <Typography variant="subtitle1">
                      CERTIFICATE_EXPIRY
                    </Typography>
                    <Typography variant="h6">1</Typography>
                  </Stack>
                  <Divider
                    variant={"fullWidth"}
                    sx={{
                      borderColor: "white",
                    }}
                  />
                  <Stack direction={"row"} justifyContent={"space-between"}>
                    <Typography variant="subtitle1">REDIS_DOWN</Typography>
                    <Typography variant="h6">1</Typography>
                  </Stack>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Box mt={3}>
        <Typography variant={"h5"}>Instances</Typography>
        {server?.instances.length === 0 && (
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
                No Instances to Monitor!
              </Typography>
            </Stack>
          </ContentPlaceholder>
        )}
        <Grid container mt={1} spacing={2}>
          {server?.instances.map((instance) => {
            return (
              <Grid item key={instance.id}>
                <InstanceCard
                  serverId={Number(server.id)}
                  instance={instance}
                />
              </Grid>
            );
          })}
        </Grid>
      </Box>
      {server && (
        <ServerFormDialog
          existingServer={server}
          open={editServer}
          onClose={toggleUpsertDialog}
          onServerUpsert={onServerUpserted}
        />
      )}
      {server && (
        <ConfirmDialog
          label={`Server ${server.name}`}
          open={deletingServer}
          onConfirm={onDeleteServer}
          errorMsg={error}
        />
      )}
      {server && (
        <InstanceFormDialog
          serverId={Number(id)}
          open={addingInstance}
          onClose={toggleInstanceDialog}
          onInstanceUpsert={onInstanceUpserted}
        />
      )}
    </Box>
  );
};

export default ServerDashboard;
