const db = require("../config/db");

exports.getAllProducts = async (req, res) => {
  try {
    const { category } = req.query;

    let sql = `
      SELECT 
        p.id,
        p.name,
        p.price,
        p.status,
        p.image,
        p.short_description,
        p.description,
        p.category_id,
        p.created_at,
        c.name AS category_name,
        c.slug AS category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `;

    const params = [];

    if (category) {
      sql += ` WHERE c.slug = ? `;
      params.push(category);
    }

    sql += ` ORDER BY p.id DESC `;

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: "Lỗi lấy danh sách sản phẩm",
      error: error.message,
    });
  }
};


exports.getProductById = async (req, res) => {
  try {
    const sql = `
      SELECT 
        p.id,
        p.name,
        p.price,
        p.status,
        p.image,
        p.short_description,
        p.description,
        p.category_id,
        p.created_at,
        c.name AS category_name,
        c.slug AS category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
      LIMIT 1
    `;

    const [rows] = await db.query(sql, [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy sản phẩm",
      });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Lỗi lấy chi tiết sản phẩm",
      error: error.message,
    });
  }
};