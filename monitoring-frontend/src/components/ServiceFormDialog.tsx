import { Send } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
} from "@mui/material";
import React, { ReactNode, useState } from "react";
import clusterMonitorService from "../services/cluser_monitor.service";

interface ServiceFormDialogProps {
  serverId: number;
  instanceId: number;
  existingService?: Service;
  open: boolean;
  onClose: () => void;
  onServiceUpsert: (service: Service) => void;
}

const emptyService: Service = {
  name: "",
  description: "",
  service_url: "",
  job_type: "DOCKER_CONTAINER",
  status: "up",
};

const ServiceFormDialog: React.FC<ServiceFormDialogProps> = ({
  serverId,
  instanceId,
  existingService,
  open,
  onClose,
  onServiceUpsert,
}) => {
  const [service, setService] = useState<Service>(
    existingService ? existingService : emptyService
  );
  const [errors, setErrors] = useState({
    name: "",
    description: "",
    service_url: "",
  });
  const [upserting, setUpserting] = useState<boolean>(false);

  const resetForm = () => {
    setService(existingService ? existingService : emptyService);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let nameErrorMsg = "";
    let descriptionErrorMsg = "";
    let serviceUrlErrorMsg = "";
    let error = false;
    if (service.name.length === 0) {
      nameErrorMsg = "Service name is required";
      error = true;
    }
    if (service.description && service.description.length > 200) {
      descriptionErrorMsg = "Description cannot be more than 200 words!";
      error = true;
    }
    if (service.service_url.length === 0) {
      serviceUrlErrorMsg = "Service Url is required";
      error = true;
    }

    setErrors((prev) => {
      return {
        ...prev,
        name: nameErrorMsg,
        description: descriptionErrorMsg,
        service_url: serviceUrlErrorMsg,
      };
    });

    if (!error) {
      setUpserting(true);
      if (service.id) {
        clusterMonitorService
          .updateService(serverId, instanceId, service)
          .then((res: Service) => {
            onServiceUpsert({ ...res });
            resetForm();
            onClose();
          })
          .finally(() => {
            setUpserting(false);
          });
      } else {
        clusterMonitorService
          .addService(serverId, instanceId, service)
          .then((res: Service) => {
            onServiceUpsert({ ...res });
            resetForm();
            onClose();
          })
          .finally(() => {
            setUpserting(false);
          });
      }
    }
  };

  const onNameChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedName = e.target.value;
    let errorMsg = "";
    if (updatedName.length === 0) {
      errorMsg = "Service name is required";
    }

    setErrors((prev) => {
      return { ...prev, name: errorMsg };
    });
    setService((prev) => {
      return { ...prev, name: updatedName };
    });
  };

  const onDescriptionChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedDescription = e.target.value;
    let errorMsg = "";
    if (updatedDescription.length > 200) {
      errorMsg = "Description cannot be more than 200 words!";
    }

    setErrors((prev) => {
      return { ...prev, description: errorMsg };
    });
    setService((prev) => {
      return { ...prev, description: updatedDescription };
    });
  };

  const onServiceUrlChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedUrl = e.target.value;
    let errorMsg = "";
    if (updatedUrl.length === 0) {
      errorMsg = "Service Url is required";
    }

    setErrors((prev) => {
      return { ...prev, service_url: errorMsg };
    });
    setService((prev) => {
      return { ...prev, service_url: e.target.value };
    });
  };

  const onJobTypeChange = (
    event: SelectChangeEvent<"DJANGO_API" | "CADVISOR" | "DOCKER_CONTAINER">,
    child: ReactNode
  ) => {
    const jobType = event.target.value;

    console.log(event);
    let updatedJobType: "DJANGO_API" | "CADVISOR" | "DOCKER_CONTAINER" =
      "DOCKER_CONTAINER";
    if (jobType === "DJANGO_API") {
      updatedJobType = "DJANGO_API";
    } else if (jobType === "CADVISOR") {
      updatedJobType = "CADVISOR";
    }
    setService((prev) => {
      return { ...prev, job_type: updatedJobType };
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        component: "form",
        onSubmit: handleSubmit,
      }}
    >
      <DialogTitle>{service.id ? "Edit" : "New"} Service</DialogTitle>
      <DialogContent sx={{ width: "500px" }}>
        <DialogContentText mb={2}>
          {service.id ? "Edit" : "Add a new"} Service for monitoring
        </DialogContentText>
        <Stack direction={"column"} spacing={2}>
          <TextField
            id="name"
            name="name"
            label="Service Name"
            autoFocus
            required
            margin="dense"
            fullWidth
            variant={"outlined"}
            value={service.name}
            error={errors.name.length > 0}
            helperText={errors.name}
            onChange={onNameChange}
          />
          <TextField
            id="description"
            name="description"
            label="Description"
            multiline={true}
            margin="dense"
            fullWidth
            minRows={3}
            variant={"outlined"}
            value={service.description}
            error={errors.description.length > 0}
            helperText={errors.description}
            onChange={onDescriptionChange}
          />
          <TextField
            id="service_url"
            name="service_url"
            label="Service Metric Url"
            variant={"outlined"}
            margin="dense"
            fullWidth
            required
            value={service.service_url}
            error={errors.service_url.length > 0}
            helperText={errors.service_url}
            onChange={onServiceUrlChange}
          />
          <Select
            inputProps={{ "aria-label": "Without label" }}
            value={service.job_type}
            onChange={onJobTypeChange}
            required
          >
            <MenuItem value={"DOCKER_CONTAINER"}>Docker Container</MenuItem>
            <MenuItem value={"DJANGO_API"}>Django API</MenuItem>
            <MenuItem value={"CADVISOR"}>cAdvisor</MenuItem>
          </Select>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant={"outlined"} color={"secondary"}>
          Cancel
        </Button>
        <LoadingButton
          type="submit"
          variant={"contained"}
          color={"primary"}
          loading={upserting}
        >
          <span>Submit</span>
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
};

export default ServiceFormDialog;
