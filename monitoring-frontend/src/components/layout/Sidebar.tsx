import { Dashboard, MonitorHeart, People, Settings } from "@mui/icons-material";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";
import { useLocation } from "react-router-dom";

const drawerWidth = 220;

const Sidebar = () => {
  const location = useLocation();
  const menuItems = [
    {
      label: "Dashboard",
      icon: <Dashboard />,
      path: "/",
    },
    {
      label: "Monitor",
      icon: <MonitorHeart />,
      path: "/monitor",
    },
    {
      label: "Users",
      icon: <People />,
      path: "/users",
    },
    {
      label: "Configuration",
      icon: <Settings />,
      path: "/config",
    },
  ];
  return (
    <Drawer
      variant={"permanent"}
      anchor={"left"}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto", padding: "8px" }}>
        <List>
          {menuItems.map((item) => {
            return (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  sx={{
                    bgcolor: `${
                      item.path !== "/" &&
                      location.pathname.startsWith(item.path)
                        ? "#E8EFCF"
                        : ""
                    }`,
                    borderRadius: "10px",
                    [`&:hover`]: {
                      background: "#F5F7F5",
                    },
                  }}
                  disableRipple
                  href={item.path}
                >
                  <ListItemIcon sx={{ color: "#261C2C", minWidth: "40px" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
