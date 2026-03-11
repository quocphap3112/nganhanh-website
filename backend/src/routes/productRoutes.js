const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../middleware/upload");

// GET all products
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, price, status, image, created_at FROM products ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("GET /api/products error:", error);
    res.status(500).json({ message: "Lỗi server khi lấy danh sách sản phẩm" });
  }
});

// GET product by id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [rows] = await db.query(
      "SELECT id, name, price, status, image, created_at FROM products WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("GET /api/products/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi lấy chi tiết sản phẩm" });
  }
});

// CREATE product
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price, status } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || price === undefined || price === "") {
      return res.status(400).json({ message: "Thiếu tên hoặc giá sản phẩm" });
    }

    const [result] = await db.query(
      "INSERT INTO products (name, price, status, image) VALUES (?, ?, ?, ?)",
      [name, Number(price), status || "active", image]
    );

    const [rows] = await db.query(
      "SELECT id, name, price, status, image, created_at FROM products WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "Thêm sản phẩm thành công",
      data: rows[0],
    });
  } catch (error) {
    console.error("POST /api/products error:", error);
    res.status(500).json({ message: "Lỗi server khi thêm sản phẩm" });
  }
});

// UPDATE product
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, price, status } = req.body;

    const [checkRows] = await db.query(
      "SELECT id, image FROM products WHERE id = ?",
      [id]
    );

    if (checkRows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    const oldProduct = checkRows[0];
    const image = req.file ? req.file.filename : oldProduct.image;

    await db.query(
      "UPDATE products SET name = ?, price = ?, status = ?, image = ? WHERE id = ?",
      [name, Number(price), status || "active", image, id]
    );

    const [rows] = await db.query(
      "SELECT id, name, price, status, image, created_at FROM products WHERE id = ?",
      [id]
    );

    res.json({
      message: "Cập nhật sản phẩm thành công",
      data: rows[0],
    });
  } catch (error) {
    console.error("PUT /api/products/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi cập nhật sản phẩm" });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [checkRows] = await db.query(
      "SELECT id, name, price, status, image, created_at FROM products WHERE id = ?",
      [id]
    );

    if (checkRows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    await db.query("DELETE FROM products WHERE id = ?", [id]);

    res.json({
      message: "Xóa sản phẩm thành công",
      data: checkRows[0],
    });
  } catch (error) {
    console.error("DELETE /api/products/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi xóa sản phẩm" });
  }
});

module.exports = router;