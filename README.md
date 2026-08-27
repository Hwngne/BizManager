# BizManager — Nền Tảng Quản Lý Doanh Nghiệp Thông Minh & Hiện Đại

BizManager là một hệ thống quản lý bán hàng và vận hành doanh nghiệp toàn diện, được thiết kế theo phong cách tối giản (Minimalism), hiện đại (Modern) và chuyên nghiệp (Professional). Giao diện tối ưu hóa khoảng trắng, sử dụng cấu trúc thẻ (Card UI) và hiệu ứng chuyển động mượt mà mang lại trải nghiệm làm việc tốt nhất cho người quản lý và nhân viên trong thời gian dài.

---

##  Các Tính Năng Cốt Lõi

### 1. Màn hình Đăng nhập Doanh nghiệp Premium
*   **Thiết kế Split-screen:** Chia đôi màn hình giữa mảng giới thiệu thương hiệu hiện đại (chứa lưới grid chuyển động, các quả cầu sáng glow dịu nhẹ) và thẻ đăng nhập tinh tế.
*   **Trải nghiệm Một Chạm (Frictionless Demo):** Hỗ trợ 3 tài khoản Demo (Admin 👑, Manager 💼, Staff 👤) tự động điền và đăng nhập ngay lập tức chỉ với 1 click.
*   **Đa ngôn ngữ (Language Switcher):** Tích hợp bộ chuyển đổi ngôn ngữ **Tiếng Việt 🇻🇳 / English 🇺🇸** thời gian thực cho toàn bộ màn hình đăng nhập.
*   **SSO Integration:** Tích hợp sẵn các cổng liên kết xác thực một chạm qua Google và Microsoft.

### 2. Dashboard Tổng quan thông minh
*   **Chỉ số KPI:** Tổng doanh thu, doanh thu hôm nay, đơn hàng chờ xử lý, tổng sản phẩm và nhân sự hoạt động.
*   **Ngày hoạt động động:** Tự động phát hiện ngày có giao dịch gần nhất để cập nhật dữ liệu khi không có kết nối internet (tránh dashboard trống).
*   **Nút Làm mới (Simulated Real-time):** Khi click Làm mới, hệ thống sẽ chạy hiệu ứng loading và tự động giả lập sinh ra các đơn hàng ngẫu nhiên cùng thông báo đẩy (Toast notification) sinh động.
*   **Biểu đồ trực quan:** Sử dụng Recharts hiển thị xu hướng doanh thu theo ngày/tháng và phân bố trạng thái đơn hàng.

### 3. Quản lý Đơn hàng (Orders)
*   **Quy trình chuẩn hóa:** Theo dõi trạng thái đơn hàng qua các bước: *Chờ xử lý ➜ Đã xác nhận ➜ Đang xử lý ➜ Đang giao ➜ Hoàn thành / Đã hủy*.
*   **Tạo đơn hàng thực tế:** Hỗ trợ form tạo đơn hàng động, tự động tính tổng tiền dựa trên sản phẩm và số lượng được chọn, hiển thị báo giá trực quan trước khi xác nhận.

### 4. Quản lý Sản phẩm & Kho hàng (Products)
*   **Tải ảnh sản phẩm (File Upload):** Hỗ trợ tải file ảnh trực tiếp từ thiết bị (mã hóa Base64 bằng Reader API) hoặc dán link ảnh trực tiếp từ internet.
*   **Cơ chế Icon Fallback:** Tự động gán các emoji/icon đặc trưng theo từng danh mục thiết bị (Điện thoại, Laptop, Màn hình,...) nếu sản phẩm không được tải ảnh lên.
*   **Theo dõi tồn kho:** Cảnh báo các sản phẩm có số lượng tồn kho thấp (dưới 5 sản phẩm).

### 5. Phân quyền Người dùng (RBAC - Role-Based Access Control)
Hệ thống quản lý quyền truy cập nghiêm ngặt dựa trên 3 vai trò:
*   **Admin (`admin@bizmanager.vn` / `admin123`):** Toàn quyền truy cập và chỉnh sửa tất cả các mục, bao gồm cả mục Cài đặt hệ thống.
*   **Manager (`minhanh@bizmanager.vn` / `manager123`):** Xem và quản lý Đơn hàng, Sản phẩm, Khách hàng, Nhân viên, Bảng giá và Báo cáo. Không được vào mục Cài đặt.
*   **Staff (`ngochang@bizmanager.vn` / `staff123`):** Chỉ được quyền xem/xử lý Đơn hàng, kiểm tra Sản phẩm và xem Khách hàng. Không được vào mục Nhân viên, Bảng giá, Báo cáo hay Cài đặt.

---

##  Công Nghệ Sử Dụng

*   **Framework:** React 18 / Vite 8 + TypeScript.
*   **Styling:** Tailwind CSS v4 (sử dụng kiến trúc biến CSS `@theme` hiện đại).
*   **State Management:** Zustand (có tích hợp `persist` middleware để lưu thông tin đăng nhập trong `localStorage` không bị mất khi F5).
*   **Charts:** Recharts (responsive, tooltip tùy chỉnh).
*   **Icons:** Lucide React (vector sạch, nhẹ).
*   **Notifications:** Sonner Toast (hiển thị thông báo góc màn hình mượt mà).

---

## Hướng Dẫn Cài Đặt & Chạy Thử

### Yêu cầu hệ thống
*   Đã cài đặt **Node.js** (Phiên bản khuyến nghị: v18 trở lên).

### Các bước thực hiện
1.  **Cài đặt các gói thư viện phụ thuộc:**
    ```bash
    npm install
    ```
2.  **Khởi động môi trường phát triển (Dev server):**
    ```bash
    npm run dev
    ```
    *Mặc định hệ thống sẽ mở ứng dụng tại địa chỉ: [http://localhost:3000](http://localhost:3000)*

3.  **Biên dịch tối ưu hóa cho Production (Build):**
    ```bash
    npm run build
    ```

---

##  Cấu Trúc Thư Mục Dự Án

```text
src/
├── components/          # Các thành phần tái sử dụng
│   ├── layout/          # Layout Sidebar, Header, Layout khung chính
│   ├── ui/              # Bộ UI Library (Button, Input, Badge, Modal,...)
│   └── auth/            # ProtectedRoute kiểm soát phân quyền (RBAC)
├── data/                # Mock data ban đầu (sản phẩm, nhân viên, khách hàng)
├── pages/               # Các trang giao diện chính
│   ├── auth/            # LoginPage (Đăng nhập)
│   ├── dashboard/       # DashboardPage (Tổng quan)
│   ├── orders/          # OrdersPage (Đơn hàng)
│   ├── products/        # ProductsPage (Sản phẩm & Kho)
│   └── settings/        # SettingsPage (Cài đặt)
├── store/               # Zustand Stores (authStore, appStore)
├── types/               # TypeScript Type Definitions
├── App.tsx              # Router & cấu hình luồng chính
└── index.css            # CSS gốc tích hợp Tailwind v4
```

---

##  Lưu Ý Khi Triển Khai Thực Tế (Deployment)

1.  **Code Splitting:** Dự án đã cấu hình tối ưu hóa `manualChunks` trong `vite.config.ts` để phân tách mã nguồn của các thư viện lớn như biểu đồ (`recharts`) và icons (`lucide-react`) ra các file riêng biệt. Giúp file Javascript chính tải ban đầu giảm từ **836kB** xuống còn **158kB**.
2.  **SPA Routing:** Khi triển khai trên các hosting tĩnh như Vercel hoặc Netlify, hãy thêm tệp cấu hình chuyển hướng (`_redirects` cho Netlify hoặc `vercel.json` cho Vercel) để tránh lỗi 404 khi người dùng nhấn phím F5 tại các trang con. Chi tiết được hướng dẫn cụ thể trong tệp `deployment_guide.md` ở thư mục dự án.
