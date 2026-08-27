# BizManager

BizManager là một website quản lý bán hàng được mình xây dựng để mô phỏng một hệ thống quản lý doanh nghiệp thực tế.

Project tập trung vào các nghiệp vụ chính như quản lý đơn hàng, sản phẩm, khách hàng, nhân viên, giá sản phẩm và theo dõi doanh thu.

Công nghệ sử dụng: React, TypeScript, quản lý state, phân quyền người dùng và xây dựng giao diện quản lý có thể mở rộng.

---

## Chức năng chính

### 1. Đăng nhập

Hệ thống có 3 loại tài khoản:

- Admin
- Manager
- Staff

Mỗi tài khoản có quyền truy cập khác nhau tùy theo role.

Ngoài ra, màn hình đăng nhập có hỗ trợ chuyển đổi giữa Tiếng Việt và English.

> Lưu ý: Các tài khoản hiện tại chỉ phục vụ cho mục đích demo. Project chưa kết nối hệ thống authentication thực tế.

---

### 2. Dashboard

Dashboard dùng để theo dõi nhanh tình hình hoạt động của hệ thống.

Một số thông tin được hiển thị:

- Tổng doanh thu
- Doanh thu trong ngày
- Tổng số đơn hàng
- Đơn hàng đang chờ xử lý
- Tổng số sản phẩm
- Số lượng nhân viên đang hoạt động
- Doanh thu theo thời gian
- Phân bố trạng thái đơn hàng
- Các đơn hàng gần đây
- Sản phẩm bán chạy

Biểu đồ được xây dựng bằng Recharts.

---

### 3. Quản lý đơn hàng

Trang Orders dùng để theo dõi và xử lý đơn hàng.

Các trạng thái đơn hàng:

```text
Pending
   ↓
Confirmed
   ↓
Processing
   ↓
Shipping
   ↓
Completed
