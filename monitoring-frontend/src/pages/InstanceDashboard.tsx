import {
  AddCircleOutline,
  ArrowBackIosNew,
  DeleteOutline,
  EditOutlined,
} from "@mui/icons-material";
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material";
import ServiceCard from "../components/ServiceCard";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import instanceService from "../services/instance.service";
import InstanceFormDialog from "../components/InstanceFormDialog";
import ConfirmDialog from "../components/ConfirmDialog";
import ServiceFormDialog from "../components/ServiceFormDialog";
import ContentPlaceholder from "../components/ContentPlaceholder";

const InstanceDashboard = () => {
  const [instance, setInstance] = useState<Instance>();
  const [loading, setLoading] = useState<boolean>(false);
  const { id, instanceId } = useParams();
  const navigate = useNavigate();
  const [editInstance, setEditInstance] = useState<boolean>(false);
  const [addingService, setAddingService] = useState<boolean>(false);
  const [deletingInstance, setDeletingInstance] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  const serverId = Number(id);
  const instanceIdNum = Number(instanceId);

  useEffect(() => {
    const fetchInstance = async (serverId: number, instanceId: number) => {
      try {
        setLoading(true);
        const data = await instanceService.getInstanceById(
          serverId,
          instanceId
        );
        setInstance(data);
      } catch (ex) {
      } finally {
        setLoading(false);
      }
    };

    fetchInstance(serverId, instanceIdNum);
  }, []);

  const toggleUpsertDialog = () => {
    setEditInstance((prev) => !prev);
  };

  const toggleServiceDialog = () => {
    setAddingService((prev) => !prev);
  };

  const onInstanceUpserted = (instance: Instance) => {
    setInstance(instance);
  };

  const onServiceUpserted = (service: Service) => {
    if (instance) {
      const updatedInstance = instance;
      updatedInstance.services.push(service);
    }
  };

  const onDeleteInstance = (agreed: boolean) => {
    if (!agreed) {
      setDeletingInstance(false);
      setError(undefined);
      return;
    }
    if (instance && instance.id) {
      instanceService
        .deleteInstance(serverId, instance.id)
        .then(() => {
          navigate(`/monitor/${serverId}`);
        })
        .catch((ex) => {
          setError("Could not delete instance!");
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
        <Typography variant={"h5"}>Instance: {instance?.name}</Typography>
        <Stack direction={"row"} justifyContent={"flex-end"} spacing={1}>
          <Button
            variant={"outlined"}
            color={"secondary"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<ArrowBackIosNew />}
            disableRipple
            href={`/monitor/${serverId}`}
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
            onClick={toggleServiceDialog}
          >
            Add Service
          </Button>
          <Button
            variant={"outlined"}
            color={"error"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<DeleteOutline />}
            disableRipple
            onClick={() => setDeletingInstance(true)}
          >
            Delete
          </Button>
        </Stack>
      </Stack>
      <Stack direction={"column"} p={1}>
        <Typography variant="body1">{instance?.description}</Typography>
        <Stack direction={"row"} mt={1} spacing={1}>
          <Typography variant="subtitle2" color={"GrayText"}>
            Docker Stack Name:
          </Typography>
          <Chip
            label={instance?.stack_name}
            size={"small"}
            variant="outlined"
            color={"info"}
          />
        </Stack>
        <Stack direction={"row"} mt={1} spacing={1}>
          <Typography variant="subtitle2" color={"GrayText"}>
            Domain Name:
          </Typography>
          <Chip
            label={instance?.domain_name}
            size={"small"}
            variant="outlined"
            color={"info"}
          />
        </Stack>
      </Stack>
      {instance?.services.length === 0 && (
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
              No Services to Monitor!
            </Typography>
          </Stack>
        </ContentPlaceholder>
      )}
      <Box mt={2}>
        <Grid container spacing={2}>
          {instance?.services.map((service) => {
            return (
              <Grid item key={service.id} xs={6}>
                <ServiceCard
                  service={service}
                  serverId={serverId}
                  instanceId={instanceIdNum}
                />
              </Grid>
            );
          })}
        </Grid>
      </Box>
      {instance && (
        <InstanceFormDialog
          serverId={serverId}
          existingInstance={instance}
          open={editInstance}
          onClose={toggleUpsertDialog}
          onInstanceUpsert={onInstanceUpserted}
        />
      )}
      {instance && (
        <ServiceFormDialog
          serverId={serverId}
          instanceId={Number(instance.id)}
          open={addingService}
          onClose={toggleServiceDialog}
          onServiceUpsert={onServiceUpserted}
        />
      )}
      {instance && (
        <ConfirmDialog
          label={`Instance ${instance.stack_name}`}
          open={deletingInstance}
          onConfirm={onDeleteInstance}
          errorMsg={error}
        />
      )}
    </Box>
  );
};

export default InstanceDashboard;
