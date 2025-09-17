// controllers/roomController.js
import Room from "../models/Room.js";
import User from "../models/User.js";
import UserRoom from "../models/UserRoom.js";
import Device from "../models/Device.js";

// Lấy danh sách phòng
export const getRooms = async (req, res) => {
  console.log("Executing getRooms controller");
  console.log("req.user.role in getRooms:", req.user.role);
  try {
    let rooms;
    // ADMIN, ADULT, CHILD, GUEST có thể xem tất cả các phòng
    if (["ADMIN", "ADULT", "CHILD", "GUEST"].includes(req.user.role)) {
      rooms = await Room.findAll({
        include: [
          {
            model: User,
            attributes: ["id", "fullName", "email", "role", "avatar"],
            through: { attributes: [] },
          },
          {
            model: Device,
            attributes: ["id", "name", "type", "status"],
            as: "devices", // Đảm bảo alias "devices" khớp với association
          },
        ],
      });
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const addRoom = async (req, res) => {
  try {
    const { name, description, memberIds } = req.body;
    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền tạo phòng" });
    }

    const newRoom = await Room.create({ name, description });

    // Gán thành viên cho phòng
    if (memberIds && memberIds.length > 0) {
      const users = await User.findAll({ where: { id: memberIds } });
      await newRoom.addUsers(users);
    }

    res.status(201).json(newRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cập nhật phòng
export const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const room = await Room.findByPk(id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền cập nhật phòng" });
    }
    room.name = name || room.name;
    room.description = description || room.description;
    await room.save();
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Xóa phòng
export const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const room = await Room.findByPk(id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền xóa phòng" });
    }
    await room.destroy();
    res.json({ message: "Room deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Thêm thành viên vào phòng (chỉ ADMIN)
export const addRoomMembers = async (req, res) => {
  try {
    const { id } = req.params; // Room ID
    const { memberIds } = req.body;

    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền thêm thành viên vào phòng" });
    }

    const room = await Room.findByPk(id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (!memberIds || memberIds.length === 0) {
      return res
        .status(400)
        .json({ message: "Vui lòng cung cấp ID thành viên để thêm." });
    }

    const usersToAdd = await User.findAll({ where: { id: memberIds } });
    if (usersToAdd.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy người dùng hợp lệ để thêm." });
    }

    await room.addUsers(usersToAdd);

    res.json({ message: "Thêm thành viên vào phòng thành công!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Xóa thành viên khỏi phòng (chỉ ADMIN)
export const removeRoomMember = async (req, res) => {
  try {
    const { id, userId } = req.params; // Room ID và User ID

    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền xóa thành viên khỏi phòng" });
    }

    const room = await Room.findByPk(id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const userToRemove = await User.findByPk(userId);
    if (!userToRemove) {
      return res.status(404).json({ message: "User not found" });
    }

    await room.removeUser(userToRemove);

    res.json({ message: "Xóa thành viên khỏi phòng thành công!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
