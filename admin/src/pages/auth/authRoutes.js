const express = require("express");
const router = express.Router();

const ADMIN_ACCOUNT = {
  username: "admin",
  password: "123456",
  name: "Administrator",
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username !== ADMIN_ACCOUNT.username ||
    password !== ADMIN_ACCOUNT.password
  ) {
    return res.status(401).json({
      message: "Sai tài khoản hoặc mật khẩu",
    });
  }

  return res.json({
    message: "Đăng nhập thành công",
    token: "demo_admin_token_123",
    user: {
      username: ADMIN_ACCOUNT.username,
      name: ADMIN_ACCOUNT.name,
    },
  });
});

module.exports = router;