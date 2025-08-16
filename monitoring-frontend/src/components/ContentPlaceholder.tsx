import { Box } from "@mui/material";
import React from "react";

interface CurrentPlaceholderProps {
  children?: React.ReactNode;
}

const ContentPlaceholder: React.FC<CurrentPlaceholderProps> = ({
  children,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        border: "2px dashed rgba(0, 0, 0, 0.2)",
        minHeight: 200,
        borderRadius: "5px",
      }}
      padding={2}
      justifyContent={"center"}
      alignItems={"center"}
      mt={3}
    >
      {children}
    </Box>
  );
};

export default ContentPlaceholder;
