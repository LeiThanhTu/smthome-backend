import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { Op } from "sequelize";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret-change-me";

export const register = async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Thiếu thông tin!" });
    }

    // Kiểm tra email đã tồn tại chưa
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã tồn tại!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "GUEST", // Người dùng đăng ký luôn là GUEST
    });

    res.status(201).json({
      message: "Đăng ký thành công!",
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server!", error });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Thiếu thông tin!" });
    }

    // Tìm user trong database
    console.log("Tìm kiếm user với email:", email);
    const user = await User.findOne({ where: { email } });
    console.log("User tìm thấy:", user ? "Có" : "Không");
    if (!user) {
      return res.status(400).json({ message: "Email không tồn tại!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Sai mật khẩu!" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    console.log("User object from database:", user);
    console.log("User properties:", {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      dateOfBirth: user.dateOfBirth,
      isBlocked: user.isBlocked,
    });

    try {
      const userResponse = {
        id: user.id,
        fullName: user.fullName || "",
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        dateOfBirth: user.dateOfBirth,
        isBlocked: user.isBlocked,
      };

      console.log("User response object:", userResponse);

      res.json({
        message: "Đăng nhập thành công!",
        token,
        user: userResponse,
      });
    } catch (userError) {
      console.error("Error creating user response:", userError);
      res
        .status(500)
        .json({ message: "Lỗi tạo phản hồi người dùng!", error: userError });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi server!", error });
  }
};

// Quên mật khẩu
// Test endpoint để kiểm tra database
export const testDatabase = async (req, res) => {
  try {
    const users = await User.findAll();
    console.log("Tất cả users trong database:", users);
    res.json({
      message: "Database test",
      userCount: users.length,
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        fullName: u.fullName,
        role: u.role,
      })),
    });
  } catch (error) {
    console.error("Lỗi test database:", error);
    res
      .status(500)
      .json({ message: "Lỗi test database!", error: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(400).json({ message: "Email không tồn tại!" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetToken = resetToken;
    user.resetTokenExpire = Date.now() + 10 * 60 * 1000; // 10 phút
    await user.save();

    // TODO: gửi token qua email (ở đây trả về để test)
    res.json({ message: "Token reset password", resetToken });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

// Đặt lại mật khẩu
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const user = await User.findOne({
      where: {
        resetToken: token,
        resetTokenExpire: { [Op.gt]: Date.now() },
      },
    });

    if (!user)
      return res
        .status(400)
        .json({ message: "Token không hợp lệ hoặc hết hạn!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpire = null;
    await user.save();

    res.json({ message: "Mật khẩu đã được cập nhật!" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
