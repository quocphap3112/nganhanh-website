import { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { productService } from "../../services/productService";
import ProductForm from "../../components/forms/ProductForm";
import AppSnackbar from "../../components/common/AppSnackbar";

export default function ProductEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    price: "",
    status: "active",
    image: null,
    preview: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getById(id);
        setForm({
          name: data.name || "",
          price: data.price || "",
          status: data.status || "active",
          image: null,
          preview: data.image
            ? `http://localhost:5000/uploads/${data.image}`
            : "",
        });
      } catch (error) {
        console.error(error);
        setSnackbar({
          open: true,
          message: "Không tìm thấy sản phẩm",
          severity: "error",
        });

        setTimeout(() => {
          navigate("/products");
        }, 700);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      image: file,
      preview: URL.createObjectURL(file),
    }));
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await productService.update(id, form);

      setSnackbar({
        open: true,
        message: "Cập nhật sản phẩm thành công",
        severity: "success",
      });

      setTimeout(() => {
        navigate("/products");
      }, 700);
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: "Có lỗi khi cập nhật sản phẩm",
        severity: "error",
      });
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Sửa sản phẩm
      </Typography>

      <Card>
        <CardContent>
          <ProductForm
            form={form}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
            submitText="Cập nhật"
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