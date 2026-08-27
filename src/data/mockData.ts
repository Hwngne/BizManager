import type { Product, Customer, Employee, Order, OrderStatus, PriceHistory, Notification } from '../types';

// ============================================================
// PRODUCTS MOCK DATA
// ============================================================
export const mockProducts: Product[] = [
  // Electronics
  { id: 'P001', name: 'iPhone 15 Pro Max', category: 'Điện thoại', costPrice: 28000000, salePrice: 34990000, stock: 45, status: 'available', sold: 128, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=📱' },
  { id: 'P002', name: 'Samsung Galaxy S24 Ultra', category: 'Điện thoại', costPrice: 25000000, salePrice: 29990000, stock: 32, status: 'available', sold: 95, updatedAt: '2026-08-18', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=📱' },
  { id: 'P003', name: 'iPhone 15', category: 'Điện thoại', costPrice: 19000000, salePrice: 22990000, stock: 0, status: 'out_of_stock', sold: 210, updatedAt: '2026-08-15', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=📱' },
  { id: 'P004', name: 'Xiaomi 14 Ultra', category: 'Điện thoại', costPrice: 18000000, salePrice: 21990000, stock: 28, status: 'available', sold: 67, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=📱' },
  { id: 'P005', name: 'OPPO Find X7 Pro', category: 'Điện thoại', costPrice: 17000000, salePrice: 20490000, stock: 15, status: 'available', sold: 43, updatedAt: '2026-08-10', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=📱' },
  { id: 'P006', name: 'MacBook Pro 14" M3 Pro', category: 'Laptop', costPrice: 42000000, salePrice: 52990000, stock: 12, status: 'available', sold: 38, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=💻' },
  { id: 'P007', name: 'MacBook Air M2', category: 'Laptop', costPrice: 28000000, salePrice: 34490000, stock: 20, status: 'available', sold: 72, updatedAt: '2026-08-19', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=💻' },
  { id: 'P008', name: 'Dell XPS 15', category: 'Laptop', costPrice: 35000000, salePrice: 42990000, stock: 8, status: 'available', sold: 29, updatedAt: '2026-08-17', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=💻' },
  { id: 'P009', name: 'Lenovo ThinkPad X1 Carbon', category: 'Laptop', costPrice: 32000000, salePrice: 38990000, stock: 5, status: 'available', sold: 18, updatedAt: '2026-08-14', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=💻' },
  { id: 'P010', name: 'Asus ROG Strix G16', category: 'Laptop', costPrice: 33000000, salePrice: 39990000, stock: 0, status: 'out_of_stock', sold: 24, updatedAt: '2026-08-12', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=💻' },
  { id: 'P011', name: 'iPad Pro M4 12.9"', category: 'Máy tính bảng', costPrice: 22000000, salePrice: 28990000, stock: 18, status: 'available', sold: 56, updatedAt: '2026-08-23', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=📲' },
  { id: 'P012', name: 'Samsung Galaxy Tab S9 Ultra', category: 'Máy tính bảng', costPrice: 20000000, salePrice: 24990000, stock: 10, status: 'available', sold: 34, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=📲' },
  { id: 'P013', name: 'Apple Watch Series 9', category: 'Đồng hồ thông minh', costPrice: 8000000, salePrice: 11990000, stock: 35, status: 'available', sold: 89, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=⌚' },
  { id: 'P014', name: 'Samsung Galaxy Watch 6 Classic', category: 'Đồng hồ thông minh', costPrice: 7000000, salePrice: 9490000, stock: 22, status: 'available', sold: 45, updatedAt: '2026-08-18', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=⌚' },
  { id: 'P015', name: 'AirPods Pro 2nd Gen', category: 'Tai nghe', costPrice: 5500000, salePrice: 7490000, stock: 60, status: 'available', sold: 156, updatedAt: '2026-08-24', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=🎧' },
  { id: 'P016', name: 'Sony WH-1000XM5', category: 'Tai nghe', costPrice: 6000000, salePrice: 8490000, stock: 25, status: 'available', sold: 67, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=🎧' },
  { id: 'P017', name: 'Bose QuietComfort 45', category: 'Tai nghe', costPrice: 5800000, salePrice: 7990000, stock: 0, status: 'out_of_stock', sold: 41, updatedAt: '2026-08-10', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=🎧' },
  { id: 'P018', name: 'Samsung 27" 4K Monitor', category: 'Màn hình', costPrice: 9000000, salePrice: 12490000, stock: 14, status: 'available', sold: 28, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=🖥️' },
  { id: 'P019', name: 'LG UltraWide 34"', category: 'Màn hình', costPrice: 12000000, salePrice: 15990000, stock: 7, status: 'available', sold: 15, updatedAt: '2026-08-15', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=🖥️' },
  { id: 'P020', name: 'BenQ MOBIUZ EX2710', category: 'Màn hình', costPrice: 7500000, salePrice: 9990000, stock: 18, status: 'available', sold: 33, updatedAt: '2026-08-19', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=🖥️' },
  { id: 'P021', name: 'Logitech MX Master 3', category: 'Phụ kiện', costPrice: 1800000, salePrice: 2490000, stock: 42, status: 'available', sold: 98, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=🖱️' },
  { id: 'P022', name: 'Apple Magic Keyboard', category: 'Phụ kiện', costPrice: 2500000, salePrice: 3490000, stock: 30, status: 'available', sold: 52, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=⌨️' },
  { id: 'P023', name: 'Keychron K2 Mechanical', category: 'Phụ kiện', costPrice: 1500000, salePrice: 2190000, stock: 20, status: 'available', sold: 74, updatedAt: '2026-08-18', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=⌨️' },
  { id: 'P024', name: 'Dell 65W USB-C Charger', category: 'Phụ kiện', costPrice: 800000, salePrice: 1190000, stock: 55, status: 'available', sold: 120, updatedAt: '2026-08-24', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=🔌' },
  { id: 'P025', name: 'Anker PowerBank 26800mAh', category: 'Phụ kiện', costPrice: 700000, salePrice: 990000, stock: 65, status: 'available', sold: 145, updatedAt: '2026-08-23', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=🔋' },
  { id: 'P026', name: 'Sony A7 IV Mirrorless', category: 'Máy ảnh', costPrice: 55000000, salePrice: 68990000, stock: 3, status: 'available', sold: 8, updatedAt: '2026-08-16', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=📷' },
  { id: 'P027', name: 'Canon EOS R6 Mark II', category: 'Máy ảnh', costPrice: 48000000, salePrice: 59990000, stock: 5, status: 'available', sold: 12, updatedAt: '2026-08-14', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=📷' },
  { id: 'P028', name: 'DJI Mini 4 Pro', category: 'Máy ảnh', costPrice: 15000000, salePrice: 19990000, stock: 10, status: 'available', sold: 22, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=🚁' },
  { id: 'P029', name: 'GoPro Hero 12', category: 'Máy ảnh', costPrice: 8500000, salePrice: 11490000, stock: 18, status: 'available', sold: 38, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=📹' },
  { id: 'P030', name: 'Fujifilm X-T5', category: 'Máy ảnh', costPrice: 38000000, salePrice: 46990000, stock: 0, status: 'inactive', sold: 5, updatedAt: '2026-07-30', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=📷' },
  // More products
  { id: 'P031', name: 'Razer DeathAdder V3', category: 'Phụ kiện', costPrice: 1200000, salePrice: 1690000, stock: 38, status: 'available', sold: 88, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=🖱️' },
  { id: 'P032', name: 'HyperX Cloud II Wireless', category: 'Tai nghe', costPrice: 2800000, salePrice: 3990000, stock: 25, status: 'available', sold: 62, updatedAt: '2026-08-19', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=🎧' },
  { id: 'P033', name: 'Xiaomi Smart Band 8', category: 'Đồng hồ thông minh', costPrice: 800000, salePrice: 1190000, stock: 80, status: 'available', sold: 200, updatedAt: '2026-08-24', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=⌚' },
  { id: 'P034', name: 'ASUS ZenScreen 15.6"', category: 'Màn hình', costPrice: 5500000, salePrice: 7490000, stock: 12, status: 'available', sold: 19, updatedAt: '2026-08-17', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=🖥️' },
  { id: 'P035', name: 'TP-Link Deco XE75 Wi-Fi 6E', category: 'Mạng', costPrice: 4500000, salePrice: 6490000, stock: 22, status: 'available', sold: 35, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=📶' },
  { id: 'P036', name: 'Asus RT-AX88U Pro', category: 'Mạng', costPrice: 5800000, salePrice: 7990000, stock: 15, status: 'available', sold: 27, updatedAt: '2026-08-18', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=📶' },
  { id: 'P037', name: 'WD My Cloud 4TB', category: 'Lưu trữ', costPrice: 3200000, salePrice: 4490000, stock: 30, status: 'available', sold: 41, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=💾' },
  { id: 'P038', name: 'Samsung 990 Pro SSD 2TB', category: 'Lưu trữ', costPrice: 2500000, salePrice: 3490000, stock: 40, status: 'available', sold: 76, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=💾' },
  { id: 'P039', name: 'Seagate IronWolf 8TB', category: 'Lưu trữ', costPrice: 3800000, salePrice: 5290000, stock: 18, status: 'available', sold: 23, updatedAt: '2026-08-19', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=💾' },
  { id: 'P040', name: 'Corsair iCUE 5000X RGB', category: 'Case PC', costPrice: 4200000, salePrice: 5890000, stock: 8, status: 'available', sold: 11, updatedAt: '2026-08-15', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=🖥️' },
  { id: 'P041', name: 'NVIDIA RTX 4080 Super', category: 'GPU', costPrice: 22000000, salePrice: 27990000, stock: 6, status: 'available', sold: 9, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=🎮' },
  { id: 'P042', name: 'AMD Radeon RX 7900 XTX', category: 'GPU', costPrice: 20000000, salePrice: 25490000, stock: 4, status: 'available', sold: 7, updatedAt: '2026-08-18', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=🎮' },
  { id: 'P043', name: 'Corsair Vengeance DDR5 32GB', category: 'RAM', costPrice: 1800000, salePrice: 2590000, stock: 55, status: 'available', sold: 89, updatedAt: '2026-08-23', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=💡' },
  { id: 'P044', name: 'Intel Core i9-14900K', category: 'CPU', costPrice: 9500000, salePrice: 12990000, stock: 12, status: 'available', sold: 18, updatedAt: '2026-08-21', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=⚡' },
  { id: 'P045', name: 'AMD Ryzen 9 7950X', category: 'CPU', costPrice: 10000000, salePrice: 13490000, stock: 10, status: 'available', sold: 15, updatedAt: '2026-08-20', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=⚡' },
  { id: 'P046', name: 'Elgato Stream Deck MK.2', category: 'Phụ kiện', costPrice: 3200000, salePrice: 4490000, stock: 20, status: 'available', sold: 32, updatedAt: '2026-08-19', image: 'https://placehold.co/80x80/F0FDF4/16A34A?text=🎮' },
  { id: 'P047', name: 'Blue Yeti X Microphone', category: 'Âm thanh', costPrice: 3500000, salePrice: 4990000, stock: 15, status: 'available', sold: 28, updatedAt: '2026-08-17', image: 'https://placehold.co/80x80/FEE2E2/DC2626?text=🎙️' },
  { id: 'P048', name: 'Logitech G Pro X Superlight 2', category: 'Phụ kiện', costPrice: 1500000, salePrice: 2190000, stock: 33, status: 'available', sold: 67, updatedAt: '2026-08-22', image: 'https://placehold.co/80x80/FEF3C7/D97706?text=🖱️' },
  { id: 'P049', name: 'Acer Predator Helios 18', category: 'Laptop', costPrice: 45000000, salePrice: 55990000, stock: 3, status: 'available', sold: 5, updatedAt: '2026-08-16', image: 'https://placehold.co/80x80/EDE9FE/7C3AED?text=💻' },
  { id: 'P050', name: 'MSI Creator Z16 HX', category: 'Laptop', costPrice: 48000000, salePrice: 58990000, stock: 0, status: 'inactive', sold: 3, updatedAt: '2026-07-25', image: 'https://placehold.co/80x80/EFF6FF/2563EB?text=💻' },
];

// ============================================================
// CUSTOMERS MOCK DATA
// ============================================================
export const mockCustomers: Customer[] = [
  { id: 'C001', name: 'Nguyễn Văn An', email: 'vanan@gmail.com', phone: '0901234567', totalOrders: 12, totalSpent: 45600000, lastOrder: '2026-08-24', joinedAt: '2024-03-15' },
  { id: 'C002', name: 'Trần Thị Bình', email: 'thibinh@gmail.com', phone: '0912345678', totalOrders: 8, totalSpent: 28900000, lastOrder: '2026-08-22', joinedAt: '2024-05-20' },
  { id: 'C003', name: 'Lê Minh Châu', email: 'minhchau@email.com', phone: '0923456789', totalOrders: 15, totalSpent: 89200000, lastOrder: '2026-08-25', joinedAt: '2023-11-10' },
  { id: 'C004', name: 'Phạm Thị Dung', email: 'thidung@gmail.com', phone: '0934567890', totalOrders: 5, totalSpent: 15600000, lastOrder: '2026-08-18', joinedAt: '2025-01-08' },
  { id: 'C005', name: 'Hoàng Văn Em', email: 'vanem@yahoo.com', phone: '0945678901', totalOrders: 20, totalSpent: 125000000, lastOrder: '2026-08-24', joinedAt: '2023-06-22' },
  { id: 'C006', name: 'Vũ Thị Giang', email: 'thigiang@email.com', phone: '0956789012', totalOrders: 3, totalSpent: 9800000, lastOrder: '2026-08-10', joinedAt: '2025-05-14' },
  { id: 'C007', name: 'Đặng Văn Hùng', email: 'vanhung@gmail.com', phone: '0967890123', totalOrders: 9, totalSpent: 34200000, lastOrder: '2026-08-21', joinedAt: '2024-08-30' },
  { id: 'C008', name: 'Bùi Thị Hoa', email: 'thihoa@gmail.com', phone: '0978901234', totalOrders: 11, totalSpent: 52800000, lastOrder: '2026-08-23', joinedAt: '2024-02-18' },
  { id: 'C009', name: 'Trịnh Minh Khoa', email: 'minhkhoa@email.com', phone: '0989012345', totalOrders: 7, totalSpent: 23400000, lastOrder: '2026-08-19', joinedAt: '2024-10-05' },
  { id: 'C010', name: 'Lý Thị Lan', email: 'thilan@gmail.com', phone: '0990123456', totalOrders: 18, totalSpent: 98600000, lastOrder: '2026-08-25', joinedAt: '2023-09-12' },
  { id: 'C011', name: 'Ngô Văn Mạnh', email: 'vanmanh@email.com', phone: '0901234568', totalOrders: 4, totalSpent: 12900000, lastOrder: '2026-08-14', joinedAt: '2025-03-20' },
  { id: 'C012', name: 'Đinh Thị Nam', email: 'thinam@gmail.com', phone: '0912345679', totalOrders: 6, totalSpent: 19500000, lastOrder: '2026-08-17', joinedAt: '2024-12-01' },
  { id: 'C013', name: 'Cao Minh Phúc', email: 'minhphuc@yahoo.com', phone: '0923456790', totalOrders: 14, totalSpent: 76300000, lastOrder: '2026-08-24', joinedAt: '2023-07-28' },
  { id: 'C014', name: 'Mai Thị Quỳnh', email: 'thiquynh@email.com', phone: '0934567891', totalOrders: 2, totalSpent: 7200000, lastOrder: '2026-08-08', joinedAt: '2025-07-10' },
  { id: 'C015', name: 'Phan Văn Sơn', email: 'vanson@gmail.com', phone: '0945678902', totalOrders: 22, totalSpent: 156800000, lastOrder: '2026-08-25', joinedAt: '2023-04-15' },
  { id: 'C016', name: 'Đỗ Thị Trang', email: 'thitrang@email.com', phone: '0956789013', totalOrders: 10, totalSpent: 42300000, lastOrder: '2026-08-20', joinedAt: '2024-06-05' },
  { id: 'C017', name: 'Lưu Văn Tuấn', email: 'vantuan@gmail.com', phone: '0967890124', totalOrders: 8, totalSpent: 31600000, lastOrder: '2026-08-22', joinedAt: '2024-09-18' },
  { id: 'C018', name: 'Hà Thị Uyên', email: 'thiuyen@email.com', phone: '0978901235', totalOrders: 16, totalSpent: 87900000, lastOrder: '2026-08-24', joinedAt: '2023-12-20' },
  { id: 'C019', name: 'Trần Văn Vinh', email: 'vanvinh@gmail.com', phone: '0989012346', totalOrders: 5, totalSpent: 18400000, lastOrder: '2026-08-15', joinedAt: '2025-02-28' },
  { id: 'C020', name: 'Nguyễn Thị Xuân', email: 'thixuan@yahoo.com', phone: '0990123457', totalOrders: 13, totalSpent: 68700000, lastOrder: '2026-08-23', joinedAt: '2024-01-14' },
  { id: 'C021', name: 'Võ Minh Yến', email: 'minhyen@email.com', phone: '0901234569', totalOrders: 7, totalSpent: 25900000, lastOrder: '2026-08-19', joinedAt: '2024-11-08' },
  { id: 'C022', name: 'Dương Văn Zung', email: 'vanzung@gmail.com', phone: '0912345680', totalOrders: 9, totalSpent: 39200000, lastOrder: '2026-08-21', joinedAt: '2024-07-22' },
  { id: 'C023', name: 'Lê Thị Ánh', email: 'thianh@email.com', phone: '0923456791', totalOrders: 11, totalSpent: 51600000, lastOrder: '2026-08-23', joinedAt: '2024-04-30' },
  { id: 'C024', name: 'Phùng Văn Bảo', email: 'vanbao@gmail.com', phone: '0934567892', totalOrders: 6, totalSpent: 22800000, lastOrder: '2026-08-16', joinedAt: '2025-01-22' },
  { id: 'C025', name: 'Trương Thị Cúc', email: 'thicuc@email.com', phone: '0945678903', totalOrders: 4, totalSpent: 14100000, lastOrder: '2026-08-12', joinedAt: '2025-04-08' },
  { id: 'C026', name: 'Lý Văn Đức', email: 'vanduc@gmail.com', phone: '0956789014', totalOrders: 17, totalSpent: 93400000, lastOrder: '2026-08-25', joinedAt: '2023-08-17' },
  { id: 'C027', name: 'Trần Thị Ếm', email: 'thiem@yahoo.com', phone: '0967890125', totalOrders: 3, totalSpent: 8700000, lastOrder: '2026-08-09', joinedAt: '2025-06-15' },
  { id: 'C028', name: 'Nguyễn Văn Phong', email: 'vanphong@email.com', phone: '0978901236', totalOrders: 8, totalSpent: 33500000, lastOrder: '2026-08-20', joinedAt: '2024-10-28' },
  { id: 'C029', name: 'Lê Thị Gấm', email: 'thigam@gmail.com', phone: '0989012347', totalOrders: 12, totalSpent: 59800000, lastOrder: '2026-08-24', joinedAt: '2024-03-05' },
  { id: 'C030', name: 'Hoàng Văn Hải', email: 'vanhai@email.com', phone: '0990123458', totalOrders: 19, totalSpent: 112300000, lastOrder: '2026-08-25', joinedAt: '2023-05-10' },
];

// ============================================================
// EMPLOYEES MOCK DATA
// ============================================================
export const mockEmployees: Employee[] = [
  { id: 'E001', name: 'Nguyễn Quốc Bảo', email: 'admin@bizmanager.vn', phone: '0901111111', role: 'admin', department: 'Ban Giám đốc', position: 'Giám đốc điều hành', startDate: '2022-01-10', status: 'active' },
  { id: 'E002', name: 'Trần Thị Minh Anh', email: 'minhanh@bizmanager.vn', phone: '0902222222', role: 'manager', department: 'Kinh doanh', position: 'Trưởng phòng Kinh doanh', startDate: '2022-03-15', status: 'active' },
  { id: 'E003', name: 'Lê Văn Dũng', email: 'vandung@bizmanager.vn', phone: '0903333333', role: 'manager', department: 'Kho vận', position: 'Trưởng phòng Kho vận', startDate: '2022-06-01', status: 'active' },
  { id: 'E004', name: 'Phạm Ngọc Hà', email: 'ngochang@bizmanager.vn', phone: '0904444444', role: 'staff', department: 'Kinh doanh', position: 'Nhân viên Kinh doanh', startDate: '2023-01-15', status: 'active' },
  { id: 'E005', name: 'Hoàng Thị Lan', email: 'thilan.staff@bizmanager.vn', phone: '0905555555', role: 'staff', department: 'Kinh doanh', position: 'Nhân viên Kinh doanh', startDate: '2023-03-20', status: 'active' },
  { id: 'E006', name: 'Vũ Minh Tuấn', email: 'minhtuan@bizmanager.vn', phone: '0906666666', role: 'staff', department: 'Kho vận', position: 'Nhân viên Kho vận', startDate: '2023-05-10', status: 'active' },
  { id: 'E007', name: 'Đặng Thị Quỳnh', email: 'thiquynh@bizmanager.vn', phone: '0907777777', role: 'staff', department: 'Kinh doanh', position: 'Tư vấn bán hàng', startDate: '2023-08-01', status: 'active' },
  { id: 'E008', name: 'Bùi Văn Hùng', email: 'vanhung.staff@bizmanager.vn', phone: '0908888888', role: 'staff', department: 'CSKH', position: 'Nhân viên CSKH', startDate: '2023-09-15', status: 'active' },
  { id: 'E009', name: 'Trịnh Ngọc Linh', email: 'ngoclinh@bizmanager.vn', phone: '0909999999', role: 'manager', department: 'CSKH', position: 'Trưởng phòng CSKH', startDate: '2022-08-01', status: 'active' },
  { id: 'E010', name: 'Lý Thị Mai', email: 'thimai@bizmanager.vn', phone: '0910101010', role: 'staff', department: 'CSKH', position: 'Nhân viên CSKH', startDate: '2023-11-20', status: 'active' },
  { id: 'E011', name: 'Ngô Văn Phúc', email: 'vanphuc@bizmanager.vn', phone: '0911111112', role: 'staff', department: 'Kho vận', position: 'Nhân viên Giao hàng', startDate: '2024-01-08', status: 'active' },
  { id: 'E012', name: 'Đinh Thị Nhung', email: 'thinhung@bizmanager.vn', phone: '0912121212', role: 'staff', department: 'Kế toán', position: 'Kế toán viên', startDate: '2023-02-14', status: 'active' },
  { id: 'E013', name: 'Cao Minh Quân', email: 'minhquan@bizmanager.vn', phone: '0913131313', role: 'manager', department: 'Kế toán', position: 'Trưởng phòng Kế toán', startDate: '2022-04-20', status: 'active' },
  { id: 'E014', name: 'Mai Văn Sáng', email: 'vansang@bizmanager.vn', phone: '0914141414', role: 'staff', department: 'Kinh doanh', position: 'Tư vấn bán hàng', startDate: '2024-02-15', status: 'active' },
  { id: 'E015', name: 'Phan Thị Thủy', email: 'thithuy@bizmanager.vn', phone: '0915151515', role: 'staff', department: 'Kho vận', position: 'Nhân viên Kho', startDate: '2024-03-01', status: 'inactive' },
  { id: 'E016', name: 'Đỗ Văn Uy', email: 'vanuy@bizmanager.vn', phone: '0916161616', role: 'staff', department: 'IT', position: 'Kỹ thuật viên IT', startDate: '2023-06-15', status: 'active' },
  { id: 'E017', name: 'Lưu Thị Vân', email: 'thivan@bizmanager.vn', phone: '0917171717', role: 'staff', department: 'Kinh doanh', position: 'Nhân viên Marketing', startDate: '2024-04-10', status: 'active' },
  { id: 'E018', name: 'Hà Văn Xuyên', email: 'vanxuyen@bizmanager.vn', phone: '0918181818', role: 'staff', department: 'CSKH', position: 'Nhân viên CSKH', startDate: '2024-05-20', status: 'active' },
  { id: 'E019', name: 'Trần Thị Yến', email: 'thiyen@bizmanager.vn', phone: '0919191919', role: 'staff', department: 'Kế toán', position: 'Kế toán viên', startDate: '2024-06-01', status: 'active' },
  { id: 'E020', name: 'Nguyễn Văn Zéro', email: 'vanzero@bizmanager.vn', phone: '0920202020', role: 'staff', department: 'IT', position: 'Quản trị hệ thống', startDate: '2022-11-15', status: 'active' },
  { id: 'E021', name: 'Võ Thị Ánh', email: 'thianh@bizmanager.vn', phone: '0921212121', role: 'staff', department: 'Kinh doanh', position: 'Tư vấn bán hàng', startDate: '2024-07-15', status: 'active' },
  { id: 'E022', name: 'Dương Minh Bình', email: 'minhbinh@bizmanager.vn', phone: '0922222223', role: 'staff', department: 'Kho vận', position: 'Nhân viên Giao hàng', startDate: '2024-08-01', status: 'active' },
];

// ============================================================
// ORDERS MOCK DATA
// ============================================================
const paymentMethods: Order['paymentMethod'][] = ['cash', 'bank_transfer', 'credit_card', 'e_wallet'];
const statuses: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipping', 'completed', 'cancelled'];

export const mockOrders: Order[] = [
  { id: 'ORD-001', customerId: 'C015', customerName: 'Phan Văn Sơn', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P006', productName: 'MacBook Pro 14" M3 Pro', quantity: 1, unitPrice: 52990000 }], total: 52990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-25' },
  { id: 'ORD-002', customerId: 'C003', customerName: 'Lê Minh Châu', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P001', productName: 'iPhone 15 Pro Max', quantity: 1, unitPrice: 34990000 }, { productId: 'P013', productName: 'Apple Watch Series 9', quantity: 1, unitPrice: 11990000 }], total: 46980000, paymentMethod: 'credit_card', status: 'shipping', createdAt: '2026-08-24' },
  { id: 'ORD-003', customerId: 'C010', customerName: 'Lý Thị Lan', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P002', productName: 'Samsung Galaxy S24 Ultra', quantity: 2, unitPrice: 29990000 }], total: 59980000, paymentMethod: 'bank_transfer', status: 'processing', createdAt: '2026-08-24' },
  { id: 'ORD-004', customerId: 'C005', customerName: 'Hoàng Văn Em', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P015', productName: 'AirPods Pro 2nd Gen', quantity: 3, unitPrice: 7490000 }], total: 22470000, paymentMethod: 'e_wallet', status: 'confirmed', createdAt: '2026-08-25' },
  { id: 'ORD-005', customerId: 'C026', customerName: 'Lý Văn Đức', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P007', productName: 'MacBook Air M2', quantity: 1, unitPrice: 34490000 }], total: 34490000, paymentMethod: 'bank_transfer', status: 'pending', createdAt: '2026-08-25' },
  { id: 'ORD-006', customerId: 'C018', customerName: 'Hà Thị Uyên', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P011', productName: 'iPad Pro M4 12.9"', quantity: 1, unitPrice: 28990000 }, { productId: 'P022', productName: 'Apple Magic Keyboard', quantity: 1, unitPrice: 3490000 }], total: 32480000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-23' },
  { id: 'ORD-007', customerId: 'C029', customerName: 'Lê Thị Gấm', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P021', productName: 'Logitech MX Master 3', quantity: 2, unitPrice: 2490000 }, { productId: 'P023', productName: 'Keychron K2 Mechanical', quantity: 1, unitPrice: 2190000 }], total: 7170000, paymentMethod: 'cash', status: 'completed', createdAt: '2026-08-23' },
  { id: 'ORD-008', customerId: 'C001', customerName: 'Nguyễn Văn An', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P016', productName: 'Sony WH-1000XM5', quantity: 1, unitPrice: 8490000 }], total: 8490000, paymentMethod: 'e_wallet', status: 'cancelled', createdAt: '2026-08-22' },
  { id: 'ORD-009', customerId: 'C013', customerName: 'Cao Minh Phúc', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P004', productName: 'Xiaomi 14 Ultra', quantity: 1, unitPrice: 21990000 }], total: 21990000, paymentMethod: 'bank_transfer', status: 'shipping', createdAt: '2026-08-22' },
  { id: 'ORD-010', customerId: 'C030', customerName: 'Hoàng Văn Hải', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P026', productName: 'Sony A7 IV Mirrorless', quantity: 1, unitPrice: 68990000 }], total: 68990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-22' },
  { id: 'ORD-011', customerId: 'C020', customerName: 'Nguyễn Thị Xuân', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P033', productName: 'Xiaomi Smart Band 8', quantity: 2, unitPrice: 1190000 }, { productId: 'P025', productName: 'Anker PowerBank 26800mAh', quantity: 1, unitPrice: 990000 }], total: 3370000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-21' },
  { id: 'ORD-012', customerId: 'C007', customerName: 'Đặng Văn Hùng', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P038', productName: 'Samsung 990 Pro SSD 2TB', quantity: 2, unitPrice: 3490000 }, { productId: 'P043', productName: 'Corsair Vengeance DDR5 32GB', quantity: 2, unitPrice: 2590000 }], total: 12160000, paymentMethod: 'cash', status: 'completed', createdAt: '2026-08-21' },
  { id: 'ORD-013', customerId: 'C023', customerName: 'Lê Thị Ánh', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P018', productName: 'Samsung 27" 4K Monitor', quantity: 1, unitPrice: 12490000 }], total: 12490000, paymentMethod: 'bank_transfer', status: 'processing', createdAt: '2026-08-21' },
  { id: 'ORD-014', customerId: 'C008', customerName: 'Bùi Thị Hoa', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P013', productName: 'Apple Watch Series 9', quantity: 1, unitPrice: 11990000 }], total: 11990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-20' },
  { id: 'ORD-015', customerId: 'C002', customerName: 'Trần Thị Bình', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P048', productName: 'Logitech G Pro X Superlight 2', quantity: 1, unitPrice: 2190000 }, { productId: 'P031', productName: 'Razer DeathAdder V3', quantity: 1, unitPrice: 1690000 }], total: 3880000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-20' },
  { id: 'ORD-016', customerId: 'C022', customerName: 'Dương Văn Zung', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P044', productName: 'Intel Core i9-14900K', quantity: 1, unitPrice: 12990000 }, { productId: 'P041', productName: 'NVIDIA RTX 4080 Super', quantity: 1, unitPrice: 27990000 }], total: 40980000, paymentMethod: 'bank_transfer', status: 'confirmed', createdAt: '2026-08-20' },
  { id: 'ORD-017', customerId: 'C016', customerName: 'Đỗ Thị Trang', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P014', productName: 'Samsung Galaxy Watch 6 Classic', quantity: 1, unitPrice: 9490000 }], total: 9490000, paymentMethod: 'cash', status: 'completed', createdAt: '2026-08-19' },
  { id: 'ORD-018', customerId: 'C005', customerName: 'Hoàng Văn Em', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P027', productName: 'Canon EOS R6 Mark II', quantity: 1, unitPrice: 59990000 }], total: 59990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-19' },
  { id: 'ORD-019', customerId: 'C009', customerName: 'Trịnh Minh Khoa', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P024', productName: 'Dell 65W USB-C Charger', quantity: 3, unitPrice: 1190000 }], total: 3570000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-18' },
  { id: 'ORD-020', customerId: 'C026', customerName: 'Lý Văn Đức', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P008', productName: 'Dell XPS 15', quantity: 1, unitPrice: 42990000 }], total: 42990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-18' },
  { id: 'ORD-021', customerId: 'C004', customerName: 'Phạm Thị Dung', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P015', productName: 'AirPods Pro 2nd Gen', quantity: 1, unitPrice: 7490000 }], total: 7490000, paymentMethod: 'e_wallet', status: 'pending', createdAt: '2026-08-25' },
  { id: 'ORD-022', customerId: 'C017', customerName: 'Lưu Văn Tuấn', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P028', productName: 'DJI Mini 4 Pro', quantity: 1, unitPrice: 19990000 }], total: 19990000, paymentMethod: 'bank_transfer', status: 'cancelled', createdAt: '2026-08-17' },
  { id: 'ORD-023', customerId: 'C028', customerName: 'Nguyễn Văn Phong', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P035', productName: 'TP-Link Deco XE75 Wi-Fi 6E', quantity: 2, unitPrice: 6490000 }], total: 12980000, paymentMethod: 'cash', status: 'completed', createdAt: '2026-08-17' },
  { id: 'ORD-024', customerId: 'C012', customerName: 'Đinh Thị Nam', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P019', productName: 'LG UltraWide 34"', quantity: 1, unitPrice: 15990000 }], total: 15990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-16' },
  { id: 'ORD-025', customerId: 'C024', customerName: 'Phùng Văn Bảo', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P047', productName: 'Blue Yeti X Microphone', quantity: 1, unitPrice: 4990000 }, { productId: 'P046', productName: 'Elgato Stream Deck MK.2', quantity: 1, unitPrice: 4490000 }], total: 9480000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-16' },
  { id: 'ORD-026', customerId: 'C030', customerName: 'Hoàng Văn Hải', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P005', productName: 'OPPO Find X7 Pro', quantity: 2, unitPrice: 20490000 }], total: 40980000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-15' },
  { id: 'ORD-027', customerId: 'C011', customerName: 'Ngô Văn Mạnh', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P025', productName: 'Anker PowerBank 26800mAh', quantity: 5, unitPrice: 990000 }], total: 4950000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-15' },
  { id: 'ORD-028', customerId: 'C019', customerName: 'Trần Văn Vinh', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P032', productName: 'HyperX Cloud II Wireless', quantity: 1, unitPrice: 3990000 }], total: 3990000, paymentMethod: 'cash', status: 'processing', createdAt: '2026-08-24' },
  { id: 'ORD-029', customerId: 'C006', customerName: 'Vũ Thị Giang', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P029', productName: 'GoPro Hero 12', quantity: 1, unitPrice: 11490000 }], total: 11490000, paymentMethod: 'credit_card', status: 'shipping', createdAt: '2026-08-23' },
  { id: 'ORD-030', customerId: 'C003', customerName: 'Lê Minh Châu', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P009', productName: 'Lenovo ThinkPad X1 Carbon', quantity: 1, unitPrice: 38990000 }], total: 38990000, paymentMethod: 'bank_transfer', status: 'pending', createdAt: '2026-08-25' },
  // Additional orders
  { id: 'ORD-031', customerId: 'C010', customerName: 'Lý Thị Lan', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P012', productName: 'Samsung Galaxy Tab S9 Ultra', quantity: 1, unitPrice: 24990000 }], total: 24990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-14' },
  { id: 'ORD-032', customerId: 'C015', customerName: 'Phan Văn Sơn', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P045', productName: 'AMD Ryzen 9 7950X', quantity: 1, unitPrice: 13490000 }, { productId: 'P042', productName: 'AMD Radeon RX 7900 XTX', quantity: 1, unitPrice: 25490000 }], total: 38980000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-13' },
  { id: 'ORD-033', customerId: 'C018', customerName: 'Hà Thị Uyên', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P037', productName: 'WD My Cloud 4TB', quantity: 2, unitPrice: 4490000 }], total: 8980000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-12' },
  { id: 'ORD-034', customerId: 'C026', customerName: 'Lý Văn Đức', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P020', productName: 'BenQ MOBIUZ EX2710', quantity: 1, unitPrice: 9990000 }], total: 9990000, paymentMethod: 'cash', status: 'completed', createdAt: '2026-08-11' },
  { id: 'ORD-035', customerId: 'C013', customerName: 'Cao Minh Phúc', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P036', productName: 'Asus RT-AX88U Pro', quantity: 1, unitPrice: 7990000 }], total: 7990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-10' },
  { id: 'ORD-036', customerId: 'C001', customerName: 'Nguyễn Văn An', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P039', productName: 'Seagate IronWolf 8TB', quantity: 1, unitPrice: 5290000 }], total: 5290000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-09' },
  { id: 'ORD-037', customerId: 'C021', customerName: 'Võ Minh Yến', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P004', productName: 'Xiaomi 14 Ultra', quantity: 1, unitPrice: 21990000 }], total: 21990000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-08' },
  { id: 'ORD-038', customerId: 'C030', customerName: 'Hoàng Văn Hải', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P011', productName: 'iPad Pro M4 12.9"', quantity: 2, unitPrice: 28990000 }], total: 57980000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-07' },
  { id: 'ORD-039', customerId: 'C008', customerName: 'Bùi Thị Hoa', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P002', productName: 'Samsung Galaxy S24 Ultra', quantity: 1, unitPrice: 29990000 }], total: 29990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-06' },
  { id: 'ORD-040', customerId: 'C015', customerName: 'Phan Văn Sơn', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P049', productName: 'Acer Predator Helios 18', quantity: 1, unitPrice: 55990000 }], total: 55990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-05' },
  { id: 'ORD-041', customerId: 'C010', customerName: 'Lý Thị Lan', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P001', productName: 'iPhone 15 Pro Max', quantity: 1, unitPrice: 34990000 }], total: 34990000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-08-04' },
  { id: 'ORD-042', customerId: 'C022', customerName: 'Dương Văn Zung', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P015', productName: 'AirPods Pro 2nd Gen', quantity: 2, unitPrice: 7490000 }], total: 14980000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-08-03' },
  { id: 'ORD-043', customerId: 'C005', customerName: 'Hoàng Văn Em', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P006', productName: 'MacBook Pro 14" M3 Pro', quantity: 1, unitPrice: 52990000 }], total: 52990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-02' },
  { id: 'ORD-044', customerId: 'C016', customerName: 'Đỗ Thị Trang', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P007', productName: 'MacBook Air M2', quantity: 1, unitPrice: 34490000 }], total: 34490000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-08-01' },
  { id: 'ORD-045', customerId: 'C003', customerName: 'Lê Minh Châu', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P018', productName: 'Samsung 27" 4K Monitor', quantity: 2, unitPrice: 12490000 }], total: 24980000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-07-28' },
  { id: 'ORD-046', customerId: 'C029', customerName: 'Lê Thị Gấm', employeeId: 'E004', employeeName: 'Phạm Ngọc Hà', items: [{ productId: 'P013', productName: 'Apple Watch Series 9', quantity: 1, unitPrice: 11990000 }, { productId: 'P015', productName: 'AirPods Pro 2nd Gen', quantity: 1, unitPrice: 7490000 }], total: 19480000, paymentMethod: 'e_wallet', status: 'completed', createdAt: '2026-07-25' },
  { id: 'ORD-047', customerId: 'C026', customerName: 'Lý Văn Đức', employeeId: 'E021', employeeName: 'Võ Thị Ánh', items: [{ productId: 'P026', productName: 'Sony A7 IV Mirrorless', quantity: 1, unitPrice: 68990000 }], total: 68990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-07-20' },
  { id: 'ORD-048', customerId: 'C018', customerName: 'Hà Thị Uyên', employeeId: 'E007', employeeName: 'Đặng Thị Quỳnh', items: [{ productId: 'P002', productName: 'Samsung Galaxy S24 Ultra', quantity: 1, unitPrice: 29990000 }, { productId: 'P014', productName: 'Samsung Galaxy Watch 6 Classic', quantity: 1, unitPrice: 9490000 }], total: 39480000, paymentMethod: 'credit_card', status: 'completed', createdAt: '2026-07-15' },
  { id: 'ORD-049', customerId: 'C030', customerName: 'Hoàng Văn Hải', employeeId: 'E005', employeeName: 'Hoàng Thị Lan', items: [{ productId: 'P008', productName: 'Dell XPS 15', quantity: 1, unitPrice: 42990000 }], total: 42990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-07-10' },
  { id: 'ORD-050', customerId: 'C015', customerName: 'Phan Văn Sơn', employeeId: 'E014', employeeName: 'Mai Văn Sáng', items: [{ productId: 'P041', productName: 'NVIDIA RTX 4080 Super', quantity: 1, unitPrice: 27990000 }], total: 27990000, paymentMethod: 'bank_transfer', status: 'completed', createdAt: '2026-07-05' },
];

// ============================================================
// REVENUE DATA
// ============================================================
export const revenueByMonth = [
  { month: 'T1', revenue: 285000000, orders: 42, profit: 68400000 },
  { month: 'T2', revenue: 312000000, orders: 48, profit: 74880000 },
  { month: 'T3', revenue: 398000000, orders: 61, profit: 95520000 },
  { month: 'T4', revenue: 356000000, orders: 54, profit: 85440000 },
  { month: 'T5', revenue: 445000000, orders: 68, profit: 106800000 },
  { month: 'T6', revenue: 478000000, orders: 73, profit: 114720000 },
  { month: 'T7', revenue: 512000000, orders: 79, profit: 122880000 },
  { month: 'T8', revenue: 389000000, orders: 58, profit: 93360000 },
  { month: 'T9', revenue: 0, orders: 0, profit: 0 },
  { month: 'T10', revenue: 0, orders: 0, profit: 0 },
  { month: 'T11', revenue: 0, orders: 0, profit: 0 },
  { month: 'T12', revenue: 0, orders: 0, profit: 0 },
];

export const revenueByDay = [
  { day: '19/8', revenue: 45200000 },
  { day: '20/8', revenue: 68900000 },
  { day: '21/8', revenue: 52400000 },
  { day: '22/8', revenue: 89600000 },
  { day: '23/8', revenue: 34200000 },
  { day: '24/8', revenue: 76800000 },
  { day: '25/8', revenue: 125000000 },
];

// ============================================================
// PRICE HISTORY
// ============================================================
export const mockPriceHistory: PriceHistory[] = [
  { id: 'PH001', productId: 'P001', productName: 'iPhone 15 Pro Max', oldCostPrice: 30000000, newCostPrice: 28000000, oldSalePrice: 36990000, newSalePrice: 34990000, updatedBy: 'Nguyễn Quốc Bảo', updatedAt: '2026-08-20', reason: 'Apple giảm giá nhập khẩu' },
  { id: 'PH002', productId: 'P003', productName: 'iPhone 15', oldCostPrice: 17000000, newCostPrice: 19000000, oldSalePrice: 20990000, newSalePrice: 22990000, updatedBy: 'Trần Thị Minh Anh', updatedAt: '2026-08-15', reason: 'Điều chỉnh theo thị trường' },
  { id: 'PH003', productId: 'P002', productName: 'Samsung Galaxy S24 Ultra', oldCostPrice: 23000000, newCostPrice: 25000000, oldSalePrice: 27990000, newSalePrice: 29990000, updatedBy: 'Nguyễn Quốc Bảo', updatedAt: '2026-08-10', reason: 'Tăng theo tỷ giá USD' },
  { id: 'PH004', productId: 'P007', productName: 'MacBook Air M2', oldCostPrice: 26000000, newCostPrice: 28000000, oldSalePrice: 32490000, newSalePrice: 34490000, updatedBy: 'Trần Thị Minh Anh', updatedAt: '2026-08-05', reason: 'Điều chỉnh biên lợi nhuận' },
  { id: 'PH005', productId: 'P015', productName: 'AirPods Pro 2nd Gen', oldCostPrice: 5000000, newCostPrice: 5500000, oldSalePrice: 6990000, newSalePrice: 7490000, updatedBy: 'Nguyễn Quốc Bảo', updatedAt: '2026-07-28', reason: 'Theo giá nhập mới' },
  { id: 'PH006', productId: 'P021', productName: 'Logitech MX Master 3', oldCostPrice: 1600000, newCostPrice: 1800000, oldSalePrice: 2190000, newSalePrice: 2490000, updatedBy: 'Trần Thị Minh Anh', updatedAt: '2026-07-20', reason: 'Giá nhập tăng' },
  { id: 'PH007', productId: 'P006', productName: 'MacBook Pro 14" M3 Pro', oldCostPrice: 44000000, newCostPrice: 42000000, oldSalePrice: 54990000, newSalePrice: 52990000, updatedBy: 'Nguyễn Quốc Bảo', updatedAt: '2026-07-15', reason: 'Apple giảm giá chính thức' },
];

// ============================================================
// NOTIFICATIONS
// ============================================================
export const mockNotifications: Notification[] = [
  { id: 'N001', type: 'order', title: 'Đơn hàng mới', message: 'Đơn hàng ORD-030 từ Lê Minh Châu vừa được tạo', read: false, createdAt: '2026-08-25T10:15:00' },
  { id: 'N002', type: 'order', title: 'Đơn hàng mới', message: 'Đơn hàng ORD-005 từ Lý Văn Đức đang chờ xử lý', read: false, createdAt: '2026-08-25T09:45:00' },
  { id: 'N003', type: 'product', title: 'Sản phẩm sắp hết hàng', message: 'Lenovo ThinkPad X1 Carbon chỉ còn 5 sản phẩm', read: false, createdAt: '2026-08-25T09:00:00' },
  { id: 'N004', type: 'order', title: 'Đơn hàng mới', message: 'Đơn hàng ORD-021 từ Phạm Thị Dung đang chờ xác nhận', read: false, createdAt: '2026-08-25T08:30:00' },
  { id: 'N005', type: 'price', title: 'Giá sản phẩm thay đổi', message: 'iPhone 15 Pro Max vừa được cập nhật giá mới', read: true, createdAt: '2026-08-20T14:00:00' },
  { id: 'N006', type: 'product', title: 'Hết hàng', message: 'iPhone 15 đã hết hàng trong kho', read: true, createdAt: '2026-08-15T11:00:00' },
  { id: 'N007', type: 'employee', title: 'Nhân viên mới', message: 'Dương Minh Bình đã gia nhập phòng Kho vận', read: true, createdAt: '2026-08-01T08:00:00' },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

export const getOrderStatusLabel = (status: OrderStatus): string => {
  const labels: Record<OrderStatus, string> = {
    pending: 'Chờ xử lý',
    confirmed: 'Đã xác nhận',
    processing: 'Đang xử lý',
    shipping: 'Đang giao',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
  };
  return labels[status];
};

export const getOrderStatusColor = (status: OrderStatus): string => {
  const colors: Record<OrderStatus, string> = {
    pending: 'badge-yellow',
    confirmed: 'badge-blue',
    processing: 'badge-purple',
    shipping: 'badge-blue',
    completed: 'badge-green',
    cancelled: 'badge-red',
  };
  return colors[status];
};

export const getProductStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    available: 'Còn hàng',
    out_of_stock: 'Hết hàng',
    inactive: 'Ngừng KD',
  };
  return labels[status] || status;
};

export const getProductStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    available: 'badge-green',
    out_of_stock: 'badge-red',
    inactive: 'badge-gray',
  };
  return colors[status] || 'badge-gray';
};

export const getRoleLabel = (role: string): string => {
  const labels: Record<string, string> = {
    admin: 'Quản trị viên',
    manager: 'Quản lý',
    staff: 'Nhân viên',
  };
  return labels[role] || role;
};

export const getPaymentMethodLabel = (method: string): string => {
  const labels: Record<string, string> = {
    cash: 'Tiền mặt',
    bank_transfer: 'Chuyển khoản',
    credit_card: 'Thẻ tín dụng',
    e_wallet: 'Ví điện tử',
  };
  return labels[method] || method;
};

export const PRODUCT_CATEGORIES = ['Điện thoại', 'Laptop', 'Máy tính bảng', 'Đồng hồ thông minh', 'Tai nghe', 'Màn hình', 'Phụ kiện', 'Máy ảnh', 'Mạng', 'Lưu trữ', 'GPU', 'CPU', 'RAM', 'Case PC', 'Âm thanh'];
export const DEPARTMENTS = ['Ban Giám đốc', 'Kinh doanh', 'Kho vận', 'CSKH', 'Kế toán', 'IT'];
