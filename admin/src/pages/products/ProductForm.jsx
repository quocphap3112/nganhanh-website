import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";

export default function ProductForm({ formData, setFormData, onSubmit }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Lỗi lấy categories:", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label>Tên sản phẩm</label>
        <input
          type="text"
          value={formData.name || ""}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
      </div>

      <div>
        <label>Danh mục</label>
        <select
          value={formData.category_id || ""}
          onChange={(e) =>
            setFormData({ ...formData, category_id: e.target.value })
          }
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Giá</label>
        <input
          type="number"
          value={formData.price || ""}
          onChange={(e) =>
            setFormData({ ...formData, price: e.target.value })
          }
        />
      </div>

      <button type="submit">Save</button>
    </form>
  );
}