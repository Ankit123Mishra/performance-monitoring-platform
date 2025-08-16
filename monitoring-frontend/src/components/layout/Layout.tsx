import { Box, Toolbar } from "@mui/material";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <Box>
      <Navbar />
      <Sidebar />
      <Box
        sx={{
          flexGrow: 1,
          marginLeft: "220px",
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
