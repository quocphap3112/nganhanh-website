import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import { NavLink, useLocation } from "react-router-dom";

export default function Sidebar({ drawerWidth }) {
  const location = useLocation();

  const menus = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Sản phẩm", icon: <Inventory2Icon />, path: "/products" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#0f172a",
          color: "#fff",
        },
      }}
    >
      <Toolbar>
        <Box>
          <Typography variant="h6" fontWeight={700}>
            NganHanh Admin
          </Typography>
        </Box>
      </Toolbar>

      <List sx={{ px: 1 }}>
        {menus.map((item) => {
          const active = location.pathname.startsWith(item.path);

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              sx={{
                borderRadius: 2,
                mb: 1,
                backgroundColor: active ? "#1976d2" : "transparent",
                "&:hover": {
                  backgroundColor: active ? "#1976d2" : "rgba(255,255,255,0.08)",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#fff", minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}