import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/api/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.error("Lỗi lấy chi tiết sản phẩm:", error);
      navigate("/products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) return null;

  return (
    <Box>
      <Button component={Link} to="/products" sx={{ mb: 3 }}>
        ← Quay lại danh sách
      </Button>

      <Card>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          <CardMedia
            component="img"
            image={
              product.image
                ? `http://localhost:5000/uploads/${product.image}`
                : "https://via.placeholder.com/600x400?text=No+Image"
            }
            alt={product.name}
            sx={{ height: { xs: 280, md: "100%" }, objectFit: "cover" }}
          />

          <CardContent sx={{ p: 4 }}>
            <Stack spacing={2}>
              <Typography variant="h4" fontWeight={700}>
                {product.name}
              </Typography>

              <Typography variant="h5" color="primary" fontWeight={700}>
                {Number(product.price).toLocaleString("vi-VN")} đ
              </Typography>

              <Chip
                label={product.status === "inactive" ? "Ẩn" : "Hiển thị"}
                color={product.status === "inactive" ? "default" : "success"}
                sx={{ width: "fit-content" }}
              />

              <Typography variant="body1" color="text.secondary">
                Đây là trang chi tiết sản phẩm. Sau này bạn có thể mở rộng thêm:
                mô tả ngắn, mô tả chi tiết, thông số kỹ thuật, thư viện ảnh...
              </Typography>
            </Stack>
          </CardContent>
        </Box>
      </Card>
    </Box>
  );
}