import { AppBar, Avatar, Toolbar, Typography, styled } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import logo from "../../assets/images/web-analytics.png";

const StyledToolbar = styled(Toolbar)({
  backgroundColor: "#3a3a3a",
});

const Logo = styled("img")({
  height: "40px",
  width: "40px",
  marginRight: "10px",
});

const Navbar = () => {
  return (
    <AppBar
      position={"fixed"}
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <StyledToolbar>
        <Logo src={logo} alt={"Monitoring Platform"} />
        <Typography variant="h6">Monitoring Platform</Typography>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            position: "fixed",
            right: "20px",
            bgcolor: deepPurple[400],
          }}
          alt={"Current User"}
        >
          AM
        </Avatar>
      </StyledToolbar>
    </AppBar>
  );
};

export default Navbar;
