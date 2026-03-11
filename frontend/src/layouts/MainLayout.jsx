import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function MainLayout() {
  const location = useLocation();

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f7f8fa" }}>
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight={700}>
            NganHanh
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              component={Link}
              to="/"
              variant={location.pathname === "/" ? "contained" : "text"}
            >
              Trang chủ
            </Button>
            <Button
              component={Link}
              to="/products"
              variant={location.pathname.startsWith("/products") ? "contained" : "text"}
            >
              Sản phẩm
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}