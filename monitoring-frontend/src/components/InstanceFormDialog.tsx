import { LoadingButton } from "@mui/lab";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import instanceService from "../services/instance.service";

interface InstanceFormDialogProps {
  serverId: number;
  existingInstance?: Instance;
  open: boolean;
  onClose: () => void;
  onInstanceUpsert: (instance: Instance) => void;
}

const emptyInstance: Instance = {
  name: "",
  description: "",
  stack_name: "",
  domain_name: "",
  services: [],
};

const InstanceFormDialog: React.FC<InstanceFormDialogProps> = ({
  serverId,
  existingInstance,
  open,
  onClose,
  onInstanceUpsert,
}) => {
  const [instance, setInstance] = useState<Instance>(
    existingInstance ? existingInstance : emptyInstance
  );
  const [errors, setErrors] = useState({
    name: "",
    description: "",
    stack_name: "",
    domain_name: "",
  });
  const [upserting, setUpserting] = useState<boolean>(false);

  const resetForm = () => {
    setInstance(existingInstance ? existingInstance : emptyInstance);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let nameErrorMsg = "";
    let descErrorMsg = "";
    let stackNameErrorMsg = "";
    let domainNameErrorMsg = "";
    let error = false;
    if (instance.name.length === 0) {
      nameErrorMsg = "Instance name is required";
      error = true;
    }
    if (instance.description && instance.description.length > 200) {
      descErrorMsg = "Description cannot be more than 200 words!";
      error = true;
    }
    if (instance.stack_name.length === 0) {
      stackNameErrorMsg = "Docker stack name is required";
      error = true;
    }
    if (instance.domain_name.length === 0) {
      domainNameErrorMsg = "Domain Name is required";
      error = true;
    }

    setErrors((prev) => {
      return {
        ...prev,
        name: nameErrorMsg,
        description: descErrorMsg,
        stack_name: stackNameErrorMsg,
        domain_name: domainNameErrorMsg,
      };
    });

    if (!error) {
      setUpserting(true);
      if (instance.id) {
        instanceService
          .updateInstance(serverId, instance)
          .then((res: Instance) => {
            onInstanceUpsert({ ...res });
            resetForm();
            onClose();
          })
          .finally(() => {
            setUpserting(false);
          });
      } else {
        instanceService
          .addInstance(serverId, instance)
          .then((res: Instance) => {
            onInstanceUpsert({ ...res });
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
      errorMsg = "Instance name is required";
    }

    setErrors((prev) => {
      return { ...prev, name: errorMsg };
    });
    setInstance((prev) => {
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
    setInstance((prev) => {
      return { ...prev, description: updatedDescription };
    });
  };

  const onStackNameChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedStackName = e.target.value;
    let errorMsg = "";
    if (updatedStackName.length === 0) {
      errorMsg = "Docker stack name is required";
    }

    setErrors((prev) => {
      return { ...prev, stack_name: errorMsg };
    });
    setInstance((prev) => {
      return { ...prev, stack_name: updatedStackName };
    });
  };

  const onDomainkNameChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedDomainName = e.target.value;
    let errorMsg = "";
    if (updatedDomainName.length === 0) {
      errorMsg = "Domain name is required";
    }

    setErrors((prev) => {
      return { ...prev, domain_name: errorMsg };
    });
    setInstance((prev) => {
      return { ...prev, domain_name: updatedDomainName };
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
      <DialogTitle>{instance.id ? "Edit" : "New"} Instance</DialogTitle>
      <DialogContent sx={{ width: "500px" }}>
        <DialogContentText mb={2}>
          {instance.id ? "Edit" : "Add a new"} Instance in the Server
        </DialogContentText>
        <Stack direction={"column"} spacing={2}>
          <TextField
            id="name"
            name="name"
            label="Instance Name"
            autoFocus
            required
            margin="dense"
            fullWidth
            variant={"outlined"}
            value={instance.name}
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
            value={instance.description}
            onChange={onDescriptionChange}
            error={errors.description.length > 0}
            helperText={errors.description}
          />
          <TextField
            id="stack_name"
            name="stack_name"
            label="Docker Stack Name"
            required
            margin="dense"
            fullWidth
            variant={"outlined"}
            value={instance.stack_name}
            error={errors.stack_name.length > 0}
            helperText={errors.stack_name}
            onChange={onStackNameChange}
          />
          <TextField
            id="domain_name"
            name="domain_name"
            label="Domain Name"
            required
            margin="dense"
            fullWidth
            variant={"outlined"}
            value={instance.domain_name}
            error={errors.domain_name.length > 0}
            helperText={errors.domain_name}
            onChange={onDomainkNameChange}
          />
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

export default InstanceFormDialog;
