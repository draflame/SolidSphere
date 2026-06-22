# 💰 Tài khoản Demo để Test Thanh toán

## 🎯 Lưu ý quan trọng

**Đây là bản DEMO MOCK - KHÔNG dùng tiền thật!**

Tất cả giao dịch đều là giả lập để test. Thông tin thẻ test từ **VNPay Sandbox**.

**Tên chủ thẻ:** TONG PHAN KIM THACH (Tống Phan Kim Thạch)

## 🏦 Thẻ ATM nội địa (VNBANK)

### ✅ Thẻ thành công

1. **NCB - Thành công**
   - Số thẻ: `9704198526191432198`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `07/15`
   - Số dư: 100,000,000 VND
   - OTP: `123456`
   - **Kết quả: Thành công** ✅

2. **NAPAS - Thành công**
   - Số thẻ: `9704000000000018` hoặc `9704020000000016`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `03/07`
   - Số dư: 100,000,000 VND
   - OTP: `otp` hoặc `123456`
   - **Kết quả: Thành công** ✅

3. **EXIMBANK - Thành công**
   - Số thẻ: `9704310005819191`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày hết hạn: `10/26`
   - Số dư: 100,000,000 VND
   - **Kết quả: Thành công** ✅

### ❌ Thẻ lỗi (để test các trường hợp)

4. **NCB - Không đủ số dư**
   - Số thẻ: `9704195798459170488`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `07/15`
   - Số dư: 10,000 VND (rất ít)
   - **Kết quả: Thẻ không đủ số dư** ❌

5. **NCB - Chưa kích hoạt**
   - Số thẻ: `9704192181368742`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `07/15`
   - **Kết quả: Thẻ chưa kích hoạt** ❌

6. **NCB - Bị khóa**
   - Số thẻ: `9704193370791314`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `07/15`
   - **Kết quả: Thẻ bị khóa** ❌

7. **NCB - Hết hạn**
   - Số thẻ: `9704194841945513`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày phát hành: `07/15`
   - **Kết quả: Thẻ bị hết hạn** ❌

## 💳 Thẻ quốc tế (INTCARD)

### ✅ Thẻ thành công

8. **VISA (No 3DS) - Thành công**
   - Số thẻ: `4456530000001005`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày hết hạn: `12/26`
   - CVC/CVV: `123`
   - **Kết quả: Thành công** ✅

9. **VISA (3DS) - Thành công**
   - Số thẻ: `4456530000001096`
   - Tên chủ thẻ: TONG PHAN KIM THACH
   - Ngày hết hạn: `12/26`
   - CVC/CVV: `123`
   - **Kết quả: Thành công** ✅

10. **MasterCard (No 3DS) - Thành công**
    - Số thẻ: `5200000000001005`
    - Tên chủ thẻ: TONG PHAN KIM THACH
    - Ngày hết hạn: `12/26`
    - CVC/CVV: `123`
    - **Kết quả: Thành công** ✅

11. **MasterCard (3DS) - Thành công**
    - Số thẻ: `5200000000001096`
    - Tên chủ thẻ: TONG PHAN KIM THACH
    - Ngày hết hạn: `12/26`
    - CVC/CVV: `123`
    - **Kết quả: Thành công** ✅

12. **JCB (No 3DS) - Thành công**
    - Số thẻ: `3337000000000008`
    - Tên chủ thẻ: TONG PHAN KIM THACH
    - Ngày hết hạn: `12/26`
    - CVC/CVV: `123`
    - **Kết quả: Thành công** ✅

13. **JCB (3DS) - Thành công**
    - Số thẻ: `3337000000200004`
    - Tên chủ thẻ: TONG PHAN KIM THACH
    - Ngày hết hạn: `12/24`
    - CVC/CVV: `123`
    - **Kết quả: Thành công** ✅

## 🔐 OTP

OTP mặc định cho TẤT CẢ giao dịch: **123456**

## 💡 Cách test

1. Vào trang tạo đơn hàng
2. Nhập số tiền (ví dụ: 100000)
3. Chọn ngân hàng
4. Nhập số thẻ từ danh sách trên
5. Nhập tên: **TONG PHAN KIM THACH**
6. Nhập ngày phát hành/hết hạn tương ứng
7. Nhập OTP: **123456**
8. Thanh toán thành công! ✅

## ⚠️ Lưu ý

- Số dư được lưu trong **memory** (reset khi restart server)
- Tất cả đều là **MOCK DATA** - không có giao dịch thật
- Chỉ để **DEMO và TEST** - không dùng trong production!
- Thông tin thẻ test từ: https://sandbox.vnpayment.vn/tryitnow/Home/CreateOrder
