import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Lỗi lấy chi tiết sản phẩm:", error);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p>Đang tải dữ liệu...</p>;

  const imageUrl = product.image
    ? `http://localhost:5000/uploads/${product.image}`
    : "";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
      <div>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            style={{ width: "100%", borderRadius: "8px" }}
          />
        ) : (
          <div>Chưa có ảnh</div>
        )}
      </div>

      <div>
        <h1>{product.name}</h1>
        <p><strong>Danh mục:</strong> {product.category_name || "Chưa phân loại"}</p>
        <p><strong>Giá:</strong> {product.price}</p>
        <p><strong>Mô tả ngắn:</strong> {product.short_description}</p>
        <div>
          <strong>Mô tả chi tiết:</strong>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}