import User from "../models/User.js";
import Room from "../models/Room.js";
import Device from "../models/Device.js";
import UserRoom from "../models/UserRoom.js"; // Import UserRoom
import bcrypt from "bcryptjs";
import DeviceRequest from "../models/DeviceRequest.js"; // Import DeviceRequest
import path from "path"; // Import path để xây dựng đường dẫn
import { fileURLToPath } from "url"; // Để có __dirname trong ES modules
import { dirname } from "path"; // Để có __dirname trong ES modules
import fs from "fs"; // Để xóa file

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Lấy danh sách tất cả user (ADMIN)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ["password", "resetToken", "resetTokenExpire"],
      },
      include: [
        {
          model: Room,
          through: { attributes: [] },
          attributes: ["id", "name"],
        },
      ],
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
      include: [
        {
          model: Room,
          through: { attributes: [] },
          attributes: ["id", "name"],
        },
      ],
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tạo user mới (chỉ ADMIN)
export const createUser = async (req, res) => {
  try {
    const { fullName, email, password, role, avatar, dateOfBirth } = req.body;

    if (!fullName || !email || !password || !role) {
      return res.status(400).json({ message: "Thiếu thông tin bắt buộc!" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã tồn tại!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role,
      avatar,
      dateOfBirth,
    });

    res.status(201).json({
      message: "Tạo người dùng thành công!",
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.avatar,
        dateOfBirth: newUser.dateOfBirth,
        isBlocked: newUser.isBlocked,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server!", error: error.message });
  }
};

// Lấy thông tin user đang đăng nhập
export const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "resetToken", "resetTokenExpire"] },
      include: [
        {
          model: Room,
          through: { attributes: [] },
          attributes: ["id", "name"],
        },
      ],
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
      include: [
        {
          model: Room,
          through: { attributes: [] },
          attributes: ["id", "name"],
        },
      ],
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cập nhật profile của chính mình
export const updateProfile = async (req, res) => {
  try {
    const { fullName, email, dateOfBirth } = req.body; // Bỏ 'avatar' ra khỏi req.body vì nó sẽ ở req.file
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.fullName = fullName || user.fullName;
    user.email = email || user.email;
    // user.avatar = avatar || user.avatar; // Dòng này sẽ được thay thế bằng logic tải lên file
    user.dateOfBirth = dateOfBirth || user.dateOfBirth;

    // Xử lý tải lên ảnh đại diện nếu có
    if (req.file) {
      // Xóa avatar cũ nếu tồn tại và không phải avatar mặc định
      if (user.avatar && user.avatar !== "/uploads/default-avatar.png") {
        const oldAvatarPath = path.join(__dirname, "..", user.avatar);
        if (fs.existsSync(oldAvatarPath)) {
          fs.unlinkSync(oldAvatarPath); // Xóa file cũ
        }
      }
      user.avatar = `/uploads/${req.file.filename}`;
    }

    await user.save();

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
    const { fullName, email, role, dateOfBirth, isBlocked } = req.body; // Bỏ 'avatar' ra khỏi req.body
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.fullName = fullName || user.fullName;
    user.email = email || user.email;
    user.role = role || user.role;
    user.dateOfBirth = dateOfBirth || user.dateOfBirth;
    user.isBlocked =
      typeof isBlocked === "boolean" ? isBlocked : user.isBlocked;

    // Xử lý tải lên ảnh đại diện nếu có
    if (req.file) {
      // Xóa avatar cũ nếu tồn tại và không phải avatar mặc định
      if (user.avatar && user.avatar !== "/uploads/default-avatar.png") {
        const oldAvatarPath = path.join(__dirname, "..", user.avatar);
        if (fs.existsSync(oldAvatarPath)) {
          fs.unlinkSync(oldAvatarPath); // Xóa file cũ
        }
      }
      user.avatar = `/uploads/${req.file.filename}`;
    }

    await user.save();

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

export const getMyDeviceRequests = async (req, res) => {
  try {
    const { id: userId } = req.user;

    const requests = await DeviceRequest.findAll({
      where: { requesterId: userId },
      include: [
        {
          model: User,
          as: "requester",
          attributes: ["id", "fullName", "email", "role"],
        },
        {
          model: Device,
          as: "device",
          attributes: ["id", "name", "type", "status", "isRestricted"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

export const getHomeOverview = async (req, res) => {
  try {
    console.log("Executing getHomeOverview");
    console.log("req.user at start of getHomeOverview:", req.user);

    if (!req.user || !req.user.role || !req.user.id) {
      console.error("req.user is not defined or incomplete in getHomeOverview");
      return res
        .status(403)
        .json({ message: "Forbidden: User information not available" });
    }

    const { role, id: userId } = req.user;
    console.log(`User Role: ${role}, User ID: ${userId}`);

    let overviewData = {};

    if (role === "GUEST") {
      console.log("User is a GUEST. Fetching total rooms, devices, and users.");
      const totalRooms = await Room.count();
      const totalDevices = await Device.count();
      const totalUsers = await User.count();
      console.log(
        `Guest - Total Rooms: ${totalRooms}, Total Devices: ${totalDevices}, Total Users: ${totalUsers}`
      );
      overviewData = {
        message:
          "Welcome to Smart Home! Please request access from an admin to see more details.",
        summary: {
          totalRooms,
          totalDevices,
          totalUsers,
        },
      };
    } else if (["ADMIN", "ADULT", "CHILD"].includes(role)) {
      console.log("User is authorized. Fetching rooms and devices...");
      let rooms;

      if (role === "ADMIN") {
        // ADMIN có thể xem tất cả các phòng và thiết bị
        rooms = await Room.findAll({
          include: [
            {
              model: User,
              through: { attributes: [] },
              attributes: ["id", "fullName", "email", "role", "avatar"],
            },
            {
              model: Device,
              as: "devices",
              attributes: ["id", "name", "type", "status", "isRestricted"],
            },
          ],
        });
      } else {
        // ADULT, CHILD chỉ xem các phòng mà họ là thành viên
        const userWithRooms = await User.findByPk(userId, {
          include: [
            {
              model: Room,
              through: { attributes: [] }, // Không lấy thông tin từ bảng UserRoom
              include: [
                {
                  model: User,
                  through: { attributes: [] },
                  attributes: ["id", "fullName", "email", "role", "avatar"],
                },
                {
                  model: Device,
                  as: "devices",
                  attributes: ["id", "name", "type", "status", "isRestricted"],
                },
              ],
            },
          ],
        });
        rooms = userWithRooms ? userWithRooms.Rooms : [];
      }

      console.log("Rooms fetched:", rooms);

      const roomsWithDevices = rooms.map((room) => {
        return {
          id: room.id,
          name: room.name,
          description: room.description,
          devices: room.devices.map((device) => ({
            id: device.id,
            name: device.name,
            type: device.type,
            status: device.status,
            isRestricted: device.isRestricted, // Thêm isRestricted
          })),
          users: room.Users.map((user) => ({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
          })),
        };
      });
      console.log("Rooms with devices and users:", roomsWithDevices);

      // Đếm tổng số user cho ADMIN, ADULT, CHILD
      const totalUsers = await User.count();
      overviewData = {
        message: `Welcome back, ${
          req.user.fullName || req.user.email
        }! Here is your home overview.`,
        summary: {
          totalRooms: roomsWithDevices.length,
          totalDevices: roomsWithDevices.reduce(
            (acc, room) => acc + room.devices.length,
            0
          ),
          totalUsers,
        },
        rooms: roomsWithDevices,
      };
    }
    res.json(overviewData);
  } catch (error) {
    console.error("Error fetching home overview:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
