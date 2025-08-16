import { Box, Stack, Typography } from "@mui/material";
import React from "react";

interface StatProps {
  alertType?: "none" | "info" | "success" | "warning" | "error";
  value: string;
  label: string;
}

const Stat: React.FC<StatProps> = ({ value, label, alertType = "none" }) => {
  let borderColor = "";
  if (alertType === "info") {
    borderColor = "teal";
  } else if (alertType === "success") {
    borderColor = "green";
  } else if (alertType === "warning") {
    borderColor = "orange";
  } else if (alertType === "error") {
    borderColor = "red";
  }
  return (
    <Box
      sx={{
        border: `1px solid ${borderColor}`,
        borderRadius: 1,
        padding: "5px",
        width: "70px",
      }}
    >
      <Stack direction="column" justifyContent="center" alignItems="center">
        <Typography variant="h4" mb={-1}>
          {value}
        </Typography>
        <Typography variant="body2">{label}</Typography>
      </Stack>
    </Box>
  );
};

export default Stat;
