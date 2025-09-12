import User from "../models/User.js";

// Lấy danh sách tất cả user (ADMIN)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy chi tiết user theo id (ADMIN)
export const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy thông tin user đang đăng nhập
export const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy profile của chính mình
export const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cập nhật profile của chính mình
export const updateProfile = async (req, res) => {
  try {
    const { fullName, email } = req.body;
    const user = await User.update(
      { fullName, email },
      { where: { id: req.user.id } }
    );
    const updatedUser = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cập nhật user (ADMIN)
export const updateUser = async (req, res) => {
  try {
    const { fullName, email, role } = req.body;
    const user = await User.update(
      { fullName, email, role },
      { where: { id: req.params.id } }
    );
    const updatedUser = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Xóa user (ADMIN)
export const deleteUser = async (req, res) => {
  try {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
