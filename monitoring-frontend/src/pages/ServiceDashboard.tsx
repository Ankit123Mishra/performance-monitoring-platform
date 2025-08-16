import {
  ArrowBackIosNew,
  DeleteOutline,
  EditOutlined,
} from "@mui/icons-material";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import clusterMonitorService from "../services/cluser_monitor.service";
import ServiceFormDialog from "../components/ServiceFormDialog";
import ConfirmDialog from "../components/ConfirmDialog";

const ServiceDashboard = () => {
  const { serverId, instanceId, serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState<Service>();
  const [loading, setLoading] = useState<boolean>(false);

  const [editService, setEditService] = useState<boolean>(false);
  const [deletingService, setDeletingService] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  const serverIdNum = Number(serverId);
  const instanceIdNum = Number(instanceId);
  const serviceIdNum = Number(serviceId);

  useEffect(() => {
    const fetchService = async (
      serverId: number,
      instanceId: number,
      serviceId: number
    ) => {
      try {
        setLoading(true);
        const data = await clusterMonitorService.getServiceById(
          serverId,
          instanceId,
          serviceId
        );
        setService(data);
      } catch (ex) {
      } finally {
        setLoading(false);
      }
    };

    fetchService(serverIdNum, instanceIdNum, serviceIdNum);
  }, []);

  const toggleUpsertDialog = () => {
    setEditService((prev) => !prev);
  };

  const onServiceUpserted = (service: Service) => {
    setService(service);
  };

  const onDeleteService = (agreed: boolean) => {
    if (!agreed) {
      setDeletingService(false);
      setError(undefined);
      return;
    }
    if (service && service.id) {
      clusterMonitorService
        .deleteService(serverIdNum, instanceIdNum, serviceIdNum)
        .then(() => {
          navigate(`/monitor/${serverIdNum}/instance/${instanceId}`);
        })
        .catch((ex) => {
          setError("Could not delete service!");
        });
    }
  };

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
          Service: {service?.name}
          <Chip
            label={`Status: ${service?.status}`}
            variant="outlined"
            color={`${
              service?.status === "UP"
                ? "success"
                : service?.status === "DOWN"
                ? "error"
                : "default"
            }`}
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
            href={`/monitor/${serverId}/instance/${instanceId}`}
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
            color={"error"}
            sx={{
              borderRadius: "20px",
            }}
            startIcon={<DeleteOutline />}
            disableRipple
            onClick={() => setDeletingService(true)}
          >
            Delete
          </Button>
        </Stack>
      </Stack>
      <Stack p={1} direction={"column"}>
        <Typography variant="body1">{service?.description}</Typography>
        <Stack direction={"row"} mt={service?.description ? 1 : 5} spacing={1}>
          <Typography variant="subtitle2" color={"GrayText"}>
            Metric URL:
          </Typography>
          <Chip
            label={service?.service_url}
            size={"small"}
            variant="outlined"
            color={"info"}
          />
        </Stack>
      </Stack>
      <Box mt={2} m={1}>
        <iframe
          src={`http://localhost:3032/d/rYdddlPWk/node-exporter-full?orgId=1&refresh=1m&var-datasource=default&var-job=node-exporter&var-node=${"192.168.0.108"}%3A9100&var-diskdevices=%5Ba-z%5D%2B%7Cnvme%5B0-9%5D%2Bn%5B0-9%5D%2B%7Cmmcblk%5B0-9%5D%2B&from=1712604421870&to=1712690821871&theme=light&kiosk`}
          height={"1000px"}
          width={"100%"}
        />
      </Box>
      {service && (
        <ServiceFormDialog
          serverId={serverIdNum}
          instanceId={instanceIdNum}
          existingService={service}
          open={editService}
          onClose={toggleUpsertDialog}
          onServiceUpsert={onServiceUpserted}
        />
      )}
      {service && (
        <ConfirmDialog
          label={`Service ${service.name}`}
          open={deletingService}
          onConfirm={onDeleteService}
          errorMsg={error}
        />
      )}
    </Box>
  );
};

export default ServiceDashboard;
