import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🔥 Seeding database...');

  // Xóa dữ liệu cũ (theo thứ tự tránh lỗi ràng buộc)
  await prisma.device.deleteMany();
  await prisma.room.deleteMany();
  await prisma.home.deleteMany();
  await prisma.user.deleteMany();

  // Tạo tài khoản ADMIN
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@local',
      fullName: 'Admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Tạo tài khoản USER
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'user@local',
      fullName: 'Regular User',
      password: userPassword,
      role: 'USER',
    },
  });

  // Tạo Home mặc định
  const home = await prisma.home.create({
    data: {
      name: 'Default Home',
      address: '123 Demo Street',
      ownerId: admin.id,
    },
  });

  // Tạo các phòng
  const rooms = await prisma.room.createMany({
    data: [
      { name: 'Living Room', homeId: home.id },
      { name: 'Bedroom', homeId: home.id },
      { name: 'Kitchen', homeId: home.id },
      { name: 'Garage', homeId: home.id },
    ],
  });

  // Lấy danh sách phòng (cần sau khi createMany)
  const allRooms = await prisma.room.findMany({ where: { homeId: home.id } });
  const livingRoom = allRooms.find(r => r.name === 'Living Room');
  const bedroom = allRooms.find(r => r.name === 'Bedroom');
  const kitchen = allRooms.find(r => r.name === 'Kitchen');
  const garage = allRooms.find(r => r.name === 'Garage');

  // Tạo các thiết bị
  await prisma.device.createMany({
    data: [
      {
        name: 'Ceiling Light',
        type: 'light',
        model: 'LGT-100',
        homeId: home.id,
        roomId: livingRoom.id,
        status: false,
        indicator: 50,
      },
      {
        name: 'Air Conditioner',
        type: 'ac',
        model: 'AC-2000',
        homeId: home.id,
        roomId: bedroom.id,
        status: false,
        indicator: 24,
      },
      {
        name: 'Smart Oven',
        type: 'oven',
        model: 'OVN-500',
        homeId: home.id,
        roomId: kitchen.id,
        status: false,
        indicator: 180, // nhiệt độ
      },
      {
        name: 'Smart Charger',
        type: 'charger',
        model: 'EV-CHG-100',
        homeId: home.id,
        roomId: garage.id,
        status: false,
        indicator: 80, // % pin
      },
    ],
  });

  console.log('✅ Seed completed successfully!');
  console.log({ admin: admin.email, user: user.email, home: home.name });
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
