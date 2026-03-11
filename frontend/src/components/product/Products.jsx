import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = category
          ? `/products?category=${category}`
          : "/products";

        const res = await api.get(url);
        setProducts(res.data);
      } catch (error) {
        console.error("Lỗi lấy sản phẩm:", error);
      }
    };

    fetchProducts();
  }, [category]);

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>

      <div style={{ marginBottom: "16px" }}>
        <button onClick={() => setSearchParams({})}>Tất cả</button>
        <button onClick={() => setSearchParams({ category: "may-x-quang" })}>
          Máy X-quang
        </button>
        <button onClick={() => setSearchParams({ category: "may-ct" })}>
          Máy CT
        </button>
        <button onClick={() => setSearchParams({ category: "may-mri" })}>
          Máy MRI
        </button>
      </div>

      <div>
        {products.map((item) => (
          <div key={item.id} style={{ marginBottom: "20px" }}>
            <h3>{item.name}</h3>
            <p>Danh mục: {item.category_name || "Chưa phân loại"}</p>
            <p>Giá: {item.price}</p>
            <Link to={`/products/${item.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}