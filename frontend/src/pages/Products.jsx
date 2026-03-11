import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Grid,
  Typography,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";
import { api } from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/api/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Lỗi lấy sản phẩm:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Danh sách sản phẩm
      </Typography>

      <Grid container spacing={3}>
        {products.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardMedia
                component="img"
                height="220"
                image={
                  item.image
                    ? `http://localhost:5000/uploads/${item.image}`
                    : "https://via.placeholder.com/400x300?text=No+Image"
                }
                alt={item.name}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  {item.name}
                </Typography>

                <Typography variant="body1" color="primary" fontWeight={700} mb={2}>
                  {Number(item.price).toLocaleString("vi-VN")} đ
                </Typography>

                <Chip
                  label={item.status === "inactive" ? "Ẩn" : "Hiển thị"}
                  color={item.status === "inactive" ? "default" : "success"}
                  size="small"
                  sx={{ mb: 2 }}
                />

                <Box>
                  <Button
                    component={Link}
                    to={`/products/${item.id}`}
                    variant="contained"
                    fullWidth
                  >
                    Xem chi tiết
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {products.length === 0 && (
          <Grid item xs={12}>
            <Typography>Chưa có sản phẩm nào.</Typography>
          </Grid>
        )}
      </Grid>
    </Box> 
  );
}