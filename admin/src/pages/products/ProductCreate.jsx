import { useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import ProductForm from "../../components/forms/ProductForm";
import AppSnackbar from "../../components/common/AppSnackbar";

export default function ProductCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    status: "active",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await productService.create(form);

      setSnackbar({
        open: true,
        message: "Thêm sản phẩm thành công",
        severity: "success",
      });

      setTimeout(() => {
        navigate("/products");
      }, 700);
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: "Có lỗi khi thêm sản phẩm",
        severity: "error",
      });
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Thêm sản phẩm
      </Typography>

      <Card>
        <CardContent>
          <ProductForm
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            submitText="Lưu"
            onCancel={() => navigate("/products")}
          />
        </CardContent>
      </Card>

      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </Box>
  );
}