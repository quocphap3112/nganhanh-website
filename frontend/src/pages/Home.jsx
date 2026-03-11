import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box
      sx={{
        py: 8,
        textAlign: "center",
      }}
    >
      <Typography variant="h3" fontWeight={700} mb={2}>
        Website giới thiệu thiết bị
      </Typography>

      <Typography variant="h6" color="text.secondary" mb={4}>
        Giải pháp thiết bị y tế và máy X-quang kỹ thuật số
      </Typography>

      <Button component={Link} to="/products" variant="contained" size="large">
        Xem sản phẩm
      </Button>
    </Box>
  );
}