const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all categories
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, slug, status, created_at FROM categories ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("GET /api/categories error:", error);
    res.status(500).json({ message: "Lỗi server khi lấy danh mục" });
  }
});

// GET category by id
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await db.query(
      "SELECT id, name, slug, status, created_at FROM categories WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("GET /api/categories/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi lấy chi tiết danh mục" });
  }
});

// CREATE category
router.post("/", async (req, res) => {
  try {
    const { name, slug, status } = req.body;

    if (!name || !slug) {
      return res.status(400).json({ message: "Thiếu tên hoặc slug" });
    }

    const [result] = await db.query(
      "INSERT INTO categories (name, slug, status) VALUES (?, ?, ?)",
      [name, slug, status || "active"]
    );

    const [rows] = await db.query(
      "SELECT id, name, slug, status, created_at FROM categories WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "Thêm danh mục thành công",
      data: rows[0],
    });
  } catch (error) {
    console.error("POST /api/categories error:", error);
    res.status(500).json({ message: "Lỗi server khi thêm danh mục" });
  }
});

// UPDATE category
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, slug, status } = req.body;

    const [checkRows] = await db.query(
      "SELECT id FROM categories WHERE id = ?",
      [id]
    );

    if (checkRows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }

    await db.query(
      "UPDATE categories SET name = ?, slug = ?, status = ? WHERE id = ?",
      [name, slug, status || "active", id]
    );

    const [rows] = await db.query(
      "SELECT id, name, slug, status, created_at FROM categories WHERE id = ?",
      [id]
    );

    res.json({
      message: "Cập nhật danh mục thành công",
      data: rows[0],
    });
  } catch (error) {
    console.error("PUT /api/categories/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi cập nhật danh mục" });
  }
});

// DELETE category
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [checkRows] = await db.query(
      "SELECT id, name, slug, status, created_at FROM categories WHERE id = ?",
      [id]
    );

    if (checkRows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }

    await db.query("DELETE FROM categories WHERE id = ?", [id]);

    res.json({
      message: "Xóa danh mục thành công",
      data: checkRows[0],
    });
  } catch (error) {
    console.error("DELETE /api/categories/:id error:", error);
    res.status(500).json({ message: "Lỗi server khi xóa danh mục" });
  }
});

module.exports = router;