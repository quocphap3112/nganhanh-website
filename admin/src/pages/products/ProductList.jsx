import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Avatar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import AppSnackbar from "../../components/common/AppSnackbar";

export default function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const fetchProducts = async () => {
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error("Lỗi lấy sản phẩm:", error);
      setSnackbar({
        open: true,
        message: "Không lấy được danh sách sản phẩm",
        severity: "error",
      });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!confirmed) return;

    try {
      await productService.remove(id);
      setSnackbar({
        open: true,
        message: "Xóa sản phẩm thành công",
        severity: "success",
      });
      fetchProducts();
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: "Có lỗi khi xóa sản phẩm",
        severity: "error",
      });
    }
  };

  return (
    <Box>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h4" fontWeight={700}>
          Quản lý sản phẩm
        </Typography>

        <Button variant="contained" onClick={() => navigate("/products/create")}>
          + Thêm sản phẩm
        </Button>
      </Box>

      <Card>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Ảnh</TableCell>
                <TableCell>Tên sản phẩm</TableCell>
                <TableCell>Giá</TableCell>
                <TableCell>Trạng thái</TableCell>
                <TableCell align="right">Hành động</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {products.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>
                    <Avatar
                      variant="rounded"
                      src={
                        item.image
                          ? `http://localhost:5000/uploads/${item.image}`
                          : ""
                      }
                      alt={item.name}
                      sx={{ width: 56, height: 56 }}
                    />
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell>
                    <Chip
                      label={item.status === "inactive" ? "Ẩn" : "Hiển thị"}
                      color={item.status === "inactive" ? "default" : "success"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      onClick={() => navigate(`/products/edit/${item.id}`)}
                    >
                      Sửa
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDelete(item.id)}
                    >
                      Xoá
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {products.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    Chưa có dữ liệu sản phẩm
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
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