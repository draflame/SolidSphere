# VNPay Demo Mock - Mô phỏng thanh toán VNPay

Bản demo mô phỏng hoàn chỉnh luồng thanh toán VNPay với mock data để test local.

## 🎯 Tính năng

- ✅ Mô phỏng 100% flow thanh toán VNPay
- ✅ UI giống hệt VNPay thật
- ✅ Mock data cho ngân hàng và tài khoản
- ✅ Xác thực OTP (demo: OTP = 123456)
- ✅ Xử lý số dư tài khoản
- ✅ Redirect về frontend sau khi thanh toán
- ✅ Không cần key VNPay thật

## 🚀 Cài đặt

```bash
cd vnpay_demo_thach
npm install
npm start
```

Server sẽ chạy tại: `http://localhost:8889`

## 📋 Flow thanh toán

1. **Tạo đơn hàng** (`/demo/create_payment_url`)
   - Nhập số tiền
   - Chọn phương thức thanh toán (VNPayQR, VNBANK, INTCARD)
   - Chọn ngôn ngữ

2. **Trang Payment Gateway** (`/demo/payment`)
   - Hiển thị thông tin giao dịch
   - Chọn ngân hàng

3. **Chọn tài khoản** (`/demo/select_bank`)
   - Chọn từ danh sách tài khoản mock
   - Xem số dư

4. **Xác thực OTP** (`/demo/otp`)
   - Nhập OTP (demo: `123456`)
   - Xác nhận thanh toán

5. **Kết quả**
   - Thành công: Redirect về frontend với params giống VNPay
   - Thất bại: Hiển thị lỗi

## 🏦 Mock Data

### Tài khoản demo:

1. **Vietcombank**
   - Số TK: 1234567890
   - Chủ TK: NGUYEN VAN A
   - Số dư: 10,000,000 VND

2. **BIDV**
   - Số TK: 0987654321
   - Chủ TK: TRAN THI B
   - Số dư: 5,000,000 VND

3. **Visa**
   - Số TK: 4111111111111111
   - Chủ TK: NGUYEN VAN C
   - Số dư: 20,000,000 VND

### OTP mặc định: `123456`

## 🔗 API Endpoints

- `GET /demo` - Trang tạo đơn hàng
- `GET /demo/create_payment_url?amount=100000` - Tạo đơn hàng với số tiền
- `POST /demo/create_payment_url` - Xử lý tạo payment URL
- `GET /demo/payment` - Trang payment gateway
- `GET /demo/select_bank` - Trang chọn ngân hàng
- `POST /demo/select_bank` - Xử lý chọn tài khoản
- `GET /demo/otp` - Trang nhập OTP
- `POST /demo/verify_otp` - Xác thực OTP và thanh toán
- `GET /demo/vnpay_return` - Callback sau khi thanh toán
- `GET /demo/vnpay_ipn` - IPN handler (mock)

## 🔄 Tích hợp với Frontend

Sau khi thanh toán thành công, hệ thống sẽ redirect về:
```
http://localhost:5173/thank_you_shopping?code=00&amount=1000000
```

Params giống hệt VNPay thật:
- `vnp_Amount`: Số tiền (x100)
- `vnp_BankCode`: Mã ngân hàng
- `vnp_ResponseCode`: Mã phản hồi (00 = thành công)
- `vnp_TxnRef`: Mã đơn hàng
- `vnp_TransactionNo`: Mã giao dịch
- ... và các params khác

## 📝 Lưu ý

- Đây là bản **DEMO MOCK** chỉ để test local
- Tất cả dữ liệu đều là giả lập
- Không kết nối với VNPay thật
- Số dư tài khoản được lưu trong memory (reset khi restart server)

## 👤 Author

Created by **Thach**

## 📄 License

ISC

