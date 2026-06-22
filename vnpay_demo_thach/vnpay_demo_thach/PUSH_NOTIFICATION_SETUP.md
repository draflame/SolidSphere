# Hướng dẫn Setup Push Notification (Firebase Cloud Messaging)

## Bước 1: Tạo Firebase Project (Miễn phí)

1. Truy cập: https://console.firebase.google.com/
2. Click **"Add project"** hoặc chọn project có sẵn
3. Điền tên project và click **"Continue"**
4. (Tùy chọn) Tắt Google Analytics nếu không cần
5. Click **"Create project"**

## Bước 2: Tạo Service Account Key

1. Vào Firebase Console > Chọn project của bạn
2. Click icon ⚙️ (Settings) > **Project Settings**
3. Vào tab **Service Accounts**
4. Click **"Generate New Private Key"**
5. Click **"Generate Key"** trong popup xác nhận
6. File JSON sẽ được tải về

## Bước 3: Lưu File vào Project

1. Đổi tên file vừa tải về thành: `firebase-service-account.json`
2. Copy file vào thư mục: `vnpay_demo_thach/config/`
3. Đảm bảo file có cấu trúc như sau:

```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com",
  ...
}
```

## Bước 4: Cài đặt Dependencies

```bash
cd vnpay_demo_thach
npm install
```

## Bước 5: Kiểm tra

1. Khởi động server: `npm start`
2. Kiểm tra console log:
   - ✅ Nếu thấy: "Firebase Admin SDK initialized successfully" → Đã setup thành công
   - ⚠️ Nếu thấy: "Firebase service account file not found" → Cần tạo file như Bước 2-3

## Lưu ý

- **Firebase FCM hoàn toàn miễn phí** - không giới hạn số lượng notifications
- File `firebase-service-account.json` chứa thông tin nhạy cảm, **KHÔNG commit lên Git**
- Đã có file `.gitignore` để tự động ignore file này
- Nếu chưa setup Firebase, push notification sẽ bị skip, nhưng email vẫn hoạt động bình thường

## Troubleshooting

### Lỗi: "Firebase service account file not found"
- Kiểm tra file có tồn tại tại: `vnpay_demo_thach/config/firebase-service-account.json`
- Đảm bảo tên file đúng chính xác

### Lỗi: "Invalid Firebase service account file"
- Kiểm tra file JSON có đúng format
- Đảm bảo có đầy đủ các field: `project_id`, `private_key`, `client_email`

### Push notification không hoạt động
- Kiểm tra console log khi khởi động server
- Đảm bảo Firebase đã được initialize thành công
- Kiểm tra device token có được gửi về server chưa
