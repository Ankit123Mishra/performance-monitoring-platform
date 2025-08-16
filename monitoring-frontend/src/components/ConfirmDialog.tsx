import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from "@mui/material";
import React from "react";

interface ConfirmDialogProps {
  open: boolean;
  label: string;
  onConfirm: (agreed: boolean) => void;
  errorMsg?: string;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  label,
  onConfirm,
  errorMsg,
}) => {
  return (
    <Dialog
      open={open}
      onClose={() => onConfirm(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      fullWidth
    >
      <DialogTitle id="alert-dialog-title">{`Deleting ${label}`}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          Do you really want to do this?
          <Box mt={2}>
            {errorMsg && <Alert severity="error">{errorMsg}</Alert>}
          </Box>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => onConfirm(false)}
          variant={"outlined"}
          color={"secondary"}
        >
          Cancel
        </Button>
        <Button
          onClick={() => onConfirm(true)}
          variant={"contained"}
          color={"primary"}
          autoFocus
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
