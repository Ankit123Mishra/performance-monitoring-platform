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
import { useState } from "react";
import serverService from "../services/server.service";
import { LoadingButton } from "@mui/lab";

interface ServerFormDialogProps {
  existingServer?: Server;
  open: boolean;
  onClose: () => void;
  onServerUpsert: (server: Server) => void;
}

const emptyServer: Server = {
  name: "",
  exporter_url: "",
  status: "up",
  instances: [],
};

const ServerFormDialog: React.FC<ServerFormDialogProps> = ({
  existingServer,
  open,
  onClose,
  onServerUpsert,
}) => {
  const [server, setServer] = useState<Server>(
    existingServer ? existingServer : emptyServer
  );
  const [errors, setErrors] = useState({
    name: "",
    description: "",
    exporterUrl: "",
  });
  const [upserting, setUpserting] = useState<boolean>(false);

  const resetForm = () => {
    setServer(existingServer ? existingServer : emptyServer);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let nameErrorMsg = "";
    let descErrorMsg = "";
    let urlErrorMsg = "";
    let error = false;
    if (server.name.length === 0) {
      nameErrorMsg = "Server name is required";
      error = true;
    }
    if (server.description && server.description.length > 200) {
      descErrorMsg = "Description cannot be more than 200 words!";
      error = true;
    }
    if (server.exporter_url.length === 0) {
      urlErrorMsg = "Exporter Url is required";
      error = true;
    }

    setErrors((prev) => {
      return {
        ...prev,
        name: nameErrorMsg,
        description: descErrorMsg,
        exporterUrl: urlErrorMsg,
      };
    });
    if (!error) {
      setUpserting(true);
      if (server.id) {
        serverService
          .updateServer(server)
          .then((res: Server) => {
            onServerUpsert({ ...res });
            resetForm();
            onClose();
          })
          .finally(() => {
            setUpserting(false);
          });
      } else {
        serverService
          .addServer(server)
          .then((res: Server) => {
            onServerUpsert({ ...res });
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
      errorMsg = "Server name is required";
    }

    setErrors((prev) => {
      return { ...prev, name: errorMsg };
    });
    setServer((prev) => {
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
    setServer((prev) => {
      return { ...prev, description: updatedDescription };
    });
  };

  const onExporterUrlChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const updatedUrl = e.target.value;
    let errorMsg = "";
    if (updatedUrl.length === 0) {
      errorMsg = "Node Exporter Url is required";
    }

    setErrors((prev) => {
      return { ...prev, exporterUrl: errorMsg };
    });
    setServer((prev) => {
      return { ...prev, exporter_url: e.target.value };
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
      <DialogTitle>{server.id ? "Edit" : "New"} Server</DialogTitle>
      <DialogContent sx={{ width: "500px" }}>
        <DialogContentText mb={2}>
          {server.id ? "Edit" : "Add a new"} Server for monitoring
        </DialogContentText>
        <Stack direction={"column"} spacing={2}>
          <TextField
            id="name"
            name="name"
            label="Server Name"
            autoFocus
            required
            margin="dense"
            fullWidth
            variant={"outlined"}
            value={server.name}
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
            value={server.description}
            onChange={onDescriptionChange}
            error={errors.description.length > 0}
            helperText={errors.description}
          />
          <TextField
            id="exporter_url"
            name="exporter_url"
            label="Exporter Url"
            variant={"outlined"}
            margin="dense"
            fullWidth
            required
            value={server.exporter_url}
            onChange={onExporterUrlChange}
            error={errors.exporterUrl.length > 0}
            helperText={errors.exporterUrl}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant={"outlined"} color={"secondary"}>
          Cancel
        </Button>
        {/* <Button type="submit" variant={"contained"} color={"primary"}>
          Submit
        </Button> */}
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

export default ServerFormDialog;
