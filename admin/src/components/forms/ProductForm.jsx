import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";

export default function ProductForm({
  form,
  onChange,
  onFileChange,
  onSubmit,
  submitText = "Lưu",
  onCancel,
}) {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      sx={{ display: "grid", gap: 2 }}
    >
      <TextField
        label="Tên sản phẩm"
        name="name"
        value={form.name}
        onChange={onChange}
        fullWidth
        required
      />

      <TextField
        label="Giá"
        name="price"
        type="number"
        value={form.price}
        onChange={onChange}
        fullWidth
        required
      />

      <TextField
        select
        label="Trạng thái"
        name="status"
        value={form.status}
        onChange={onChange}
        fullWidth
      >
        <MenuItem value="active">Hiển thị</MenuItem>
        <MenuItem value="inactive">Ẩn</MenuItem>
      </TextField>

      <Box>
        <Typography variant="body2" mb={1}>
          Ảnh sản phẩm
        </Typography>
        <input type="file" accept="image/*" onChange={onFileChange} />
      </Box>

      {form.preview && (
        <Box>
          <img
            src={form.preview}
            alt="preview"
            style={{
              width: 160,
              height: 160,
              objectFit: "cover",
              borderRadius: 8,
              border: "1px solid #ddd",
            }}
          />
        </Box>
      )}

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button type="submit" variant="contained">
          {submitText}
        </Button>

        <Button variant="outlined" onClick={onCancel}>
          Quay lại
        </Button>
      </Box>
    </Box>
  );
}