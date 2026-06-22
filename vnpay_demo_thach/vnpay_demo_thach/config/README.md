# Config Directory

## Firebase Service Account

Để sử dụng push notification, bạn cần tạo file `firebase-service-account.json`:

1. **Tạo Firebase Project:**
   - Truy cập: https://console.firebase.google.com/
   - Tạo project mới hoặc chọn project có sẵn

2. **Tạo Service Account Key:**
   - Vào **Project Settings** > **Service Accounts**
   - Click **"Generate New Private Key"**
   - File JSON sẽ được tải về

3. **Lưu file:**
   - Đổi tên file thành: `firebase-service-account.json`
   - Copy vào thư mục này: `vnpay_demo_thach/config/`

4. **File example:**
   - Xem `firebase-service-account.json.example` để biết cấu trúc file

## Lưu ý

- ⚠️ File này chứa thông tin nhạy cảm, **KHÔNG commit lên Git**
- ✅ Đã được thêm vào `.gitignore` tự động
- 📝 Nếu chưa có file này, push notification sẽ bị skip, nhưng email vẫn hoạt động

