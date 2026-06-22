# 🚀 Quick Start Guide

## Cài đặt nhanh

```bash
cd vnpay_demo_thach
npm install
npm start
```

Truy cập: http://localhost:8889/demo

## Test Flow

1. Vào http://localhost:8889/demo
2. Nhập số tiền (ví dụ: 100000)
3. Chọn phương thức thanh toán
4. Chọn tài khoản
5. Nhập OTP: **123456**
6. Thanh toán thành công!

## Tài khoản Demo

- **Vietcombank**: 1234567890 (Số dư: 10,000,000 VND)
- **BIDV**: 0987654321 (Số dư: 5,000,000 VND)  
- **Visa**: 4111111111111111 (Số dư: 20,000,000 VND)

## OTP

OTP mặc định: **123456**

## Tích hợp Frontend

Khi tạo payment URL từ frontend, sử dụng:
```
POST http://localhost:8889/demo/create_payment_url
Body: {
  amount: 100000,
  bankCode: "VNBANK",
  language: "vn",
  returnUrl: "http://localhost:5173/thank_you_shopping"
}
```

Sau khi thanh toán thành công, sẽ redirect về `returnUrl` với params giống VNPay thật.

