/**
 * VNPay Demo Mock - Mô phỏng luồng thanh toán VNPay
 * Created by Thach
 */

let express = require("express");
let router = express.Router();
const moment = require("moment");
const https = require("https");
const http = require("http");
const pushNotification = require("./push-notification");

// Mock data - Danh sách ngân hàng và tài khoản demo
// Sử dụng ảnh từ VNPay sandbox thay vì emoji
const MOCK_BANKS = [
  // Ngân hàng nội địa - ATM (sử dụng ảnh sprite từ VNPay)
  {
    code: "VNBANK",
    name: "Vietcombank",
    shortName: "VCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VietinBank",
    shortName: "VTB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "BIDV",
    shortName: "BIDV",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "AGRIBANK",
    shortName: "AGB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "SHB",
    shortName: "SHB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VIB",
    shortName: "VIB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "BAC A BANK",
    shortName: "BAB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VIET A BANK",
    shortName: "VAB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "Sacombank",
    shortName: "STB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "TECHCOMBANK",
    shortName: "TCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "ACB",
    shortName: "ACB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VPBank",
    shortName: "VPB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VIETBANK",
    shortName: "VBB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "Ngân hàng Bản Việt",
    shortName: "VCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "SeABank",
    shortName: "SSB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "WOORI BANK",
    shortName: "WOO",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "DONGA Bank",
    shortName: "DGB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "EXIMBANK",
    shortName: "EIB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "TPBank",
    shortName: "TPB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "NCB",
    shortName: "NCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "PVcomBank",
    shortName: "PVC",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "SAIGONBANK",
    shortName: "SGB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "LienVietPostBank",
    shortName: "LPB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "KienlongBank",
    shortName: "KLB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "OCEAN BANK",
    shortName: "OCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "MSB",
    shortName: "MSB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "HDBank",
    shortName: "HDB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "NAM A BANK",
    shortName: "NAB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "BAOVIET Bank",
    shortName: "BVB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "PUBLIC BANK",
    shortName: "PBV",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "PG BANK",
    shortName: "PGB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "VRB",
    shortName: "VRB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "OCB",
    shortName: "OCB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "IVB",
    shortName: "IVB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "ABBANK",
    shortName: "ABB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "MB",
    shortName: "MB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "GPBANK",
    shortName: "GPB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "Shinhan Bank",
    shortName: "SHB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "UOB",
    shortName: "UOB",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  {
    code: "VNBANK",
    name: "MIRAE ASSET",
    shortName: "MAF",
    logo: "partner_atm_acc.png",
    logoType: "image",
  },
  // Thẻ quốc tế
  {
    code: "INTCARD",
    name: "Visa",
    shortName: "VISA",
    logo: "💳",
    logoType: "emoji",
  },
  {
    code: "INTCARD",
    name: "Mastercard",
    shortName: "MC",
    logo: "💳",
    logoType: "emoji",
  },
];

// Tài khoản demo với thông tin thẻ test từ VNPay Sandbox
// Tên chủ thẻ: TONG PHAN KIM THACH
const MOCK_ACCOUNTS = [
  // Thẻ ATM nội địa - Thành công
  {
    bankCode: "VNBANK",
    accountNumber: "9704198526191432198",
    cardNumber: "9704198526191432198",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000, // 100 triệu VND
    bankName: "NCB",
    expiryDate: "07/15",
    status: "active", // Thành công
    description: "Thẻ thành công",
  },
  // Thẻ không đủ số dư
  {
    bankCode: "VNBANK",
    accountNumber: "9704195798459170488",
    cardNumber: "9704195798459170488",
    accountName: "TONG PHAN KIM THACH",
    balance: 10000, // Chỉ có 10k - không đủ số dư
    bankName: "NCB",
    expiryDate: "07/15",
    status: "insufficient_balance",
    description: "Thẻ không đủ số dư",
  },
  // Thẻ chưa kích hoạt
  {
    bankCode: "VNBANK",
    accountNumber: "9704192181368742",
    cardNumber: "9704192181368742",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "NCB",
    expiryDate: "07/15",
    status: "inactive",
    description: "Thẻ chưa kích hoạt",
  },
  // Thẻ bị khóa
  {
    bankCode: "VNBANK",
    accountNumber: "9704193370791314",
    cardNumber: "9704193370791314",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "NCB",
    expiryDate: "07/15",
    status: "locked",
    description: "Thẻ bị khóa",
  },
  // Thẻ hết hạn
  {
    bankCode: "VNBANK",
    accountNumber: "9704194841945513",
    cardNumber: "9704194841945513",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "NCB",
    expiryDate: "07/15",
    status: "expired",
    description: "Thẻ bị hết hạn",
  },
  // Thẻ quốc tế - VISA (No 3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "4456530000001005",
    cardNumber: "4456530000001005",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "VISA",
    expiryDate: "12/26",
    cvv: "123",
    status: "active",
    description: "VISA (No 3DS) - Thành công",
  },
  // Thẻ quốc tế - VISA (3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "4456530000001096",
    cardNumber: "4456530000001096",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "VISA",
    expiryDate: "12/26",
    cvv: "123",
    status: "active",
    description: "VISA (3DS) - Thành công",
  },
  // Thẻ quốc tế - MasterCard (No 3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "5200000000001005",
    cardNumber: "5200000000001005",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "MasterCard",
    expiryDate: "12/26",
    cvv: "123",
    status: "active",
    description: "MasterCard (No 3DS) - Thành công",
  },
  // Thẻ quốc tế - MasterCard (3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "5200000000001096",
    cardNumber: "5200000000001096",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "MasterCard",
    expiryDate: "12/26",
    cvv: "123",
    status: "active",
    description: "MasterCard (3DS) - Thành công",
  },
  // Thẻ quốc tế - JCB (No 3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "3337000000000008",
    cardNumber: "3337000000000008",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "JCB",
    expiryDate: "12/26",
    cvv: "123",
    status: "active",
    description: "JCB (No 3DS) - Thành công",
  },
  // Thẻ quốc tế - JCB (3DS) - Thành công
  {
    bankCode: "INTCARD",
    accountNumber: "3337000000200004",
    cardNumber: "3337000000200004",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "JCB",
    expiryDate: "12/24",
    cvv: "123",
    status: "active",
    description: "JCB (3DS) - Thành công",
  },
  // Thẻ ATM nội địa - NAPAS - Thành công
  {
    bankCode: "VNBANK",
    accountNumber: "9704000000000018",
    cardNumber: "9704000000000018",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "NAPAS",
    expiryDate: "03/07",
    status: "active",
    description: "ATM nội địa NAPAS - Thành công",
  },
  {
    bankCode: "VNBANK",
    accountNumber: "9704020000000016",
    cardNumber: "9704020000000016",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "NAPAS",
    expiryDate: "03/07",
    status: "active",
    description: "ATM nội địa NAPAS - Thành công",
  },
  // Thẻ ATM nội địa - EXIMBANK - Thành công
  {
    bankCode: "VNBANK",
    accountNumber: "9704310005819191",
    cardNumber: "9704310005819191",
    accountName: "TONG PHAN KIM THACH",
    balance: 100000000,
    bankName: "EXIMBANK",
    expiryDate: "10/26",
    status: "active",
    description: "EXIMBANK - Thành công",
  },
];

// Store transactions in memory (for demo)
let transactions = {};

// Store device tokens by email (email -> deviceToken mapping)
// Trong production, nên lưu vào database
let deviceTokensByEmail = {};

// Trang tạo đơn hàng
router.get("/", function (req, res, next) {
  res.render("demo_order", { title: "Tạo đơn hàng thanh toán Demo" });
});

router.get("/create_payment_url", function (req, res, next) {
  const amount = req.query.amount
    ? parseInt(req.query.amount.replace(/\./g, ""))
    : 10000;
  res.render("demo_order", { title: "Tạo mới đơn hàng", amount });
});

// Xử lý tạo payment URL (mock)
router.post("/create_payment_url", function (req, res, next) {
  process.env.TZ = "Asia/Ho_Chi_Minh";

  // Validate customerEmail - BẮT BUỘC
  if (!req.body.customerEmail) {
    return res.status(400).render("demo_error", {
      title: "Lỗi",
      message: "Thiếu thông tin email khách hàng. Vui lòng thử lại.",
    });
  }

  let date = new Date();
  let createDate = moment(date).format("YYYYMMDDHHmmss");
  let orderId = moment(date).format("DDHHmmss");
  let amount = req.body.amount;
  let bankCode = req.body.bankCode || "";
  let locale = req.body.language || "vn";
  let orderType = req.body.orderType || "other";
  let orderInfo = req.body.orderInfo || `Thanh toan cho ma GD: ${orderId}`;
  let returnUrl =
    req.body.returnUrl || `http://localhost:8889/demo/vnpay_return`;

  console.log(`📧 Creating payment for: ${req.body.customerEmail}`);
  console.log(`👤 Customer name: ${req.body.customerName || "N/A"}`);
  console.log(
    `🔑 Auth token: ${req.body.authToken ? "✅ Present" : "❌ Missing"}`
  );

  // Parse items từ request (nếu có)
  let items = [];
  if (req.body.items) {
    try {
      items =
        typeof req.body.items === "string"
          ? JSON.parse(req.body.items)
          : req.body.items;
    } catch (e) {
      // Nếu không parse được, tạo item mặc định
      items = [
        {
          name: orderInfo,
          quantity: 1,
          price: amount,
        },
      ];
    }
  } else {
    // Tạo item mặc định từ orderInfo
    items = [
      {
        name:
          orderType === "topup"
            ? "Nạp tiền điện thoại"
            : orderInfo || "Sản phẩm/Dịch vụ",
        quantity: 1,
        price: amount,
      },
    ];
  }

  // Lưu transaction vào memory
  let transaction = {
    orderId: orderId,
    amount: amount,
    bankCode: bankCode,
    createDate: createDate,
    status: "pending",
    locale: locale,
    orderType: orderType,
    orderInfo: orderInfo,
    returnUrl: returnUrl,
    ipAddr: req.headers["x-forwarded-for"] || req.connection.remoteAddress,
    customerEmail: req.body.customerEmail, // Email khách hàng - BẮT BUỘC
    customerName: req.body.customerName || "Khách hàng",
    items: items, // Danh sách sản phẩm
    deviceToken: req.body.deviceToken || null, // FCM device token
    authToken: req.body.authToken || null, // ⚡ JWT token để gửi email
  };

  transactions[orderId] = transaction;

  // Redirect đến trang payment gateway (mock)
  res.redirect(
    `/demo/payment?orderId=${orderId}&amount=${amount}&bankCode=${bankCode}&returnUrl=${encodeURIComponent(
      returnUrl
    )}&locale=${locale}`
  );
});

// Trang Payment Gateway (mô phỏng VNPay)
router.get("/payment", function (req, res, next) {
  let orderId = req.query.orderId;
  let amount = req.query.amount;
  let bankCode = req.query.bankCode || "";
  let returnUrl = req.query.returnUrl;
  let locale = req.query.locale || "vn";

  let transaction = transactions[orderId];
  if (!transaction) {
    return res.render("demo_error", {
      title: "Lỗi",
      message: "Giao dịch không tồn tại",
    });
  }

  // Lọc tài khoản theo bankCode nếu có
  let accounts = [];
  if (bankCode === "VNBANK") {
    accounts = MOCK_ACCOUNTS.filter((acc) => acc.bankCode === "VNBANK");
  } else if (bankCode === "INTCARD") {
    accounts = MOCK_ACCOUNTS.filter((acc) => acc.bankCode === "INTCARD");
  }

  res.render("demo_payment", {
    title: "Thanh toán qua VNPay",
    orderId: orderId,
    amount: amount,
    bankCode: bankCode,
    returnUrl: returnUrl,
    locale: locale,
    banks: MOCK_BANKS,
    accounts: accounts,
    allAccounts: MOCK_ACCOUNTS,
    transaction: transaction,
  });
});

// Trang chọn ngân hàng
router.get("/select_bank", function (req, res, next) {
  let orderId = req.query.orderId;
  let amount = req.query.amount;
  let bankCode = req.query.bankCode;
  let returnUrl = req.query.returnUrl;
  let selectedBankName = req.query.bankName;
  let cardNumber = req.query.cardNumber; // Card number từ danh sách tài khoản

  let transaction = transactions[orderId];
  if (!transaction) {
    return res.render("demo_error", {
      title: "Lỗi",
      message: "Giao dịch không tồn tại",
    });
  }

  // Cập nhật returnUrl nếu có
  if (returnUrl) {
    transaction.returnUrl = returnUrl;
  }

  // Nếu có cardNumber từ danh sách tài khoản, tự động điền và chuyển đến trang thanh toán
  if (cardNumber) {
    let account = MOCK_ACCOUNTS.find((acc) => acc.cardNumber === cardNumber);
    if (account) {
      transaction.selectedAccount = account;
      transaction.cardNumber = account.cardNumber;
      transaction.cardName = account.accountName;
      transaction.expiryDate = account.expiryDate;
      transaction.selectedBankName = account.bankName;

      return res.render("demo_bank_payment", {
        title: "Thanh toán",
        orderId: orderId,
        amount: amount,
        bankCode: bankCode,
        bankName: account.bankName,
        returnUrl: returnUrl || transaction.returnUrl,
        transaction: transaction,
        account: account,
        prefillCardNumber: account.cardNumber,
        prefillCardName: account.accountName,
        prefillExpiryDate: account.expiryDate,
      });
    }
  }

  // Nếu đã chọn ngân hàng cụ thể, chuyển đến trang thanh toán chi tiết
  if (selectedBankName) {
    transaction.selectedBankName = selectedBankName;

    return res.render("demo_bank_payment", {
      title: "Thanh toán",
      orderId: orderId,
      amount: amount,
      bankCode: bankCode,
      bankName: selectedBankName,
      returnUrl: returnUrl || transaction.returnUrl,
      transaction: transaction,
    });
  }

  // Hiển thị danh sách ngân hàng
  let availableBanks = MOCK_BANKS.filter((bank) => bank.code === bankCode);

  res.render("demo_select_bank", {
    title:
      bankCode === "VNBANK"
        ? "Danh sách Ngân hàng hỗ trợ thanh toán qua ATM-Tài khoản nội địa"
        : "Chọn thẻ quốc tế",
    orderId: orderId,
    amount: amount,
    bankCode: bankCode,
    returnUrl: returnUrl || transaction.returnUrl,
    banks: availableBanks,
    transaction: transaction,
  });
});

// Xử lý form thanh toán từ trang bank_payment
router.post("/select_bank", function (req, res, next) {
  let orderId = req.body.orderId;
  let cardNumber = req.body.cardNumber;
  let cardName = req.body.cardName;
  let returnUrl = req.body.returnUrl;

  let transaction = transactions[orderId];
  if (!transaction) {
    return res.render("demo_error", {
      title: "Lỗi",
      message: "Giao dịch không tồn tại",
    });
  }

  // Tìm account theo số thẻ nhập vào
  let account = MOCK_ACCOUNTS.find((acc) => acc.cardNumber === cardNumber);

  // Nếu không tìm thấy, tạo account demo mới với số dư lớn
  if (!account) {
    account = {
      bankCode: transaction.bankCode || "VNBANK",
      accountNumber: cardNumber,
      cardNumber: cardNumber,
      accountName: cardName || "TONG PHAN KIM THACH",
      balance: 100000000, // 100 triệu VND - số dư demo lớn để test
      bankName: transaction.selectedBankName || "Demo Bank",
      expiryDate: req.body.expiryDate || "12/26",
      status: "active",
      description: "Tài khoản demo tự động",
    };
    // Thêm vào danh sách để lần sau dùng lại
    MOCK_ACCOUNTS.push(account);
  }

  // Kiểm tra trạng thái thẻ
  if (account.status === "locked") {
    return res.render("demo_error", {
      title: "Thanh toán thất bại",
      message: "Thẻ bị khóa. Vui lòng liên hệ ngân hàng.",
      orderId: orderId,
    });
  }

  if (account.status === "expired") {
    return res.render("demo_error", {
      title: "Thanh toán thất bại",
      message: "Thẻ đã hết hạn. Vui lòng sử dụng thẻ khác.",
      orderId: orderId,
    });
  }

  if (account.status === "inactive") {
    return res.render("demo_error", {
      title: "Thanh toán thất bại",
      message: "Thẻ chưa được kích hoạt. Vui lòng liên hệ ngân hàng.",
      orderId: orderId,
    });
  }

  // Lưu thông tin vào transaction
  transaction.cardNumber = cardNumber;
  transaction.cardName = cardName;
  transaction.selectedAccount = account;
  transaction.accountNumber = account.accountNumber;

  // Redirect đến trang OTP
  res.redirect(
    `/demo/otp?orderId=${orderId}&returnUrl=${encodeURIComponent(
      returnUrl || transaction.returnUrl
    )}`
  );
});

// Trang nhập OTP
router.get("/otp", function (req, res, next) {
  let orderId = req.query.orderId;
  let returnUrl = req.query.returnUrl;

  let transaction = transactions[orderId];
  if (!transaction || !transaction.selectedAccount) {
    return res.render("demo_error", {
      title: "Lỗi",
      message: "Giao dịch không hợp lệ",
    });
  }

  // Cập nhật returnUrl nếu có
  if (returnUrl) {
    transaction.returnUrl = returnUrl;
  }

  // Generate OTP (mock - luôn là 123456)
  transaction.otp = "123456";
  transaction.otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 phút

  res.render("demo_otp", {
    title: "Xác thực OTP",
    orderId: orderId,
    returnUrl: returnUrl || transaction.returnUrl,
    transaction: transaction,
    account: transaction.selectedAccount,
    amount: transaction.amount,
  });
});

// Xử lý OTP
router.post("/verify_otp", function (req, res, next) {
  let orderId = req.body.orderId;
  let otp = req.body.otp;
  let returnUrl = req.body.returnUrl;

  let transaction = transactions[orderId];
  if (!transaction) {
    return res.render("demo_error", {
      title: "Lỗi",
      message: "Giao dịch không tồn tại",
    });
  }

  // Cập nhật returnUrl nếu có
  let finalReturnUrl =
    returnUrl ||
    transaction.returnUrl ||
    `http://localhost:8889/demo/vnpay_return`;

  // Verify OTP (mock - chấp nhận 123456 hoặc bất kỳ)
  if (otp === transaction.otp || otp === "123456") {
    // Kiểm tra số dư
    let account = transaction.selectedAccount;
    let amount = parseInt(transaction.amount);

    // Kiểm tra trạng thái thẻ
    if (account.status === "insufficient_balance" || account.balance < amount) {
      transaction.status = "failed";
      transaction.responseCode = "51";
      return res.render("demo_error", {
        title: "Thanh toán thất bại",
        message:
          "Số dư tài khoản không đủ để thanh toán. Số dư hiện tại: " +
          account.balance.toLocaleString("vi-VN") +
          " VND",
        orderId: orderId,
      });
    }

    if (account.balance >= amount) {
      // Thanh toán thành công
      account.balance -= amount;
      transaction.status = "success";
      transaction.responseCode = "00";
      transaction.payDate = moment().format("YYYYMMDDHHmmss");
      transaction.transactionNo =
        moment().format("HHmmss") + Math.floor(Math.random() * 1000);

      // Gửi email và push notification (async, không chờ kết quả)
      // Chỉ gửi nếu backend đang chạy (để tránh delay 5s timeout)
      if (transaction.authToken) {
        sendOrderConfirmationNotification(transaction, orderId, amount).catch(
          (err) => {
            console.error(
              "⚠️ Email notification failed (backend may be offline):",
              err.message
            );
          }
        );
      } else {
        console.log(
          "ℹ️ Skipping email notification (no auth token - backend offline)"
        );
      }

      // Gửi push notification (nếu có device token)
      // Tự động tìm deviceToken từ email nếu không có trong transaction
      let deviceToken = transaction.deviceToken;
      if (!deviceToken && transaction.customerEmail) {
        deviceToken = deviceTokensByEmail[transaction.customerEmail];
        if (deviceToken) {
          console.log(
            `Found deviceToken for email: ${transaction.customerEmail}`
          );
        }
      }

      if (deviceToken) {
        let orderType = transaction.orderType || "other";
        let orderInfo =
          transaction.orderInfo || `Thanh toán đơn hàng ${orderId}`;
        let items = transaction.items || [];

        // Tạo nội dung thông báo đơn giản, tinh tế, không emoji
        let notificationTitle = "Thanh toán thành công";

        // Tạo body với thông tin chi tiết, format chuyên nghiệp và dễ đọc
        let notificationBody = "";
        let paymentTime = moment().format("DD/MM/YYYY HH:mm");

        if (items.length > 0) {
          // Hiển thị danh sách sản phẩm
          if (items.length === 1) {
            let item = items[0];
            notificationBody = item.name || "Sản phẩm";
            if (item.quantity && item.quantity > 1) {
              notificationBody += ` x${item.quantity}`;
            }
          } else {
            // Hiển thị tên sản phẩm đầu tiên nếu có nhiều sản phẩm
            let firstItem = items[0];
            notificationBody = firstItem.name || "Sản phẩm";
            if (items.length > 1) {
              notificationBody += ` và ${items.length - 1} sản phẩm khác`;
            }
          }
          notificationBody += `\n${amount.toLocaleString("vi-VN")} VND`;
          notificationBody += `\nMã đơn: ${orderId}`;
        } else {
          // Fallback nếu không có items
          let productName =
            orderType === "topup" ? "Nạp tiền điện thoại" : "Sản phẩm/Dịch vụ";
          notificationBody = productName;
          notificationBody += `\n${amount.toLocaleString("vi-VN")} VND`;
          notificationBody += `\nMã đơn: ${orderId}`;
        }

        // Thêm lời cảm ơn chân thành, phù hợp xu hướng 2025
        notificationBody += `\n\nCảm ơn bạn đã tin tưởng và sử dụng dịch vụ của chúng tôi!`;

        // Tạo data payload chi tiết
        let dataPayload = {
          orderId: orderId,
          amount: amount.toString(),
          orderInfo: orderInfo,
          orderType: orderType,
          type: "payment_success",
          timestamp: moment().format("YYYY-MM-DD HH:mm:ss"),
          itemsCount: items.length.toString(),
          items: JSON.stringify(items), // Gửi danh sách sản phẩm dạng JSON
          customerName: transaction.customerName || "",
          paymentMethod:
            transaction.bankCode === "INTCARD"
              ? "Thẻ quốc tế"
              : transaction.bankCode === "VNBANK"
              ? "Thẻ nội địa"
              : "VNPay",
        };

        pushNotification
          .sendPushNotification(
            deviceToken,
            notificationTitle,
            notificationBody,
            dataPayload
          )
          .catch((err) => {
            console.error("Error sending push notification:", err);
          });
      }

      // Redirect về returnUrl với params giống VNPay
      let params = {
        vnp_Amount: amount * 100,
        vnp_BankCode: transaction.bankCode || "NCB",
        vnp_BankTranNo: transaction.transactionNo,
        vnp_CardType: transaction.bankCode === "INTCARD" ? "CREDIT" : "ATM",
        vnp_OrderInfo: "Thanh toan cho ma GD:" + orderId,
        vnp_PayDate: transaction.payDate,
        vnp_ResponseCode: "00",
        vnp_TmnCode: "DEMO123",
        vnp_TransactionNo: transaction.transactionNo,
        vnp_TransactionStatus: "00",
        vnp_TxnRef: orderId,
        vnp_SecureHash: generateMockHash(orderId, amount, transaction.payDate),
      };

      let queryString = require("qs").stringify(params);
      let redirectUrl =
        finalReturnUrl +
        (finalReturnUrl.includes("?") ? "&" : "?") +
        queryString;

      res.redirect(redirectUrl);
    } else {
      // Số dư không đủ
      transaction.status = "failed";
      transaction.responseCode = "51";
      res.render("demo_error", {
        title: "Thanh toán thất bại",
        message: "Số dư tài khoản không đủ để thanh toán",
        orderId: orderId,
      });
    }
  } else {
    // OTP sai
    transaction.otpAttempts = (transaction.otpAttempts || 0) + 1;
    if (transaction.otpAttempts >= 3) {
      transaction.status = "failed";
      transaction.responseCode = "07";
      res.render("demo_error", {
        title: "Xác thực thất bại",
        message: "Bạn đã nhập sai OTP quá nhiều lần. Giao dịch đã bị hủy.",
        orderId: orderId,
      });
    } else {
      res.render("demo_otp", {
        title: "Xác thực OTP",
        orderId: orderId,
        returnUrl: finalReturnUrl,
        transaction: transaction,
        account: transaction.selectedAccount,
        amount: transaction.amount,
        error: "OTP không đúng. Vui lòng thử lại. (Demo: OTP là 123456)",
      });
    }
  }
});

// VNPay Return Handler (mock)
router.get("/vnpay_return", function (req, res, next) {
  let vnp_Params = req.query;
  let orderId = vnp_Params["vnp_TxnRef"] || req.query.orderId;
  let responseCode = vnp_Params["vnp_ResponseCode"] || "00";

  let transaction = transactions[orderId];

  if (responseCode === "00") {
    // Thành công - redirect về frontend với VNPay params
    let queryString = require("qs").stringify(vnp_Params);
    res.redirect("http://localhost:5173/thank_you_shopping?" + queryString);
  } else {
    // Thất bại
    res.render("demo_error", {
      title: "Thanh toán thất bại",
      message: "Giao dịch không thành công. Mã lỗi: " + responseCode,
      orderId: orderId,
    });
  }
});

// IPN Handler (mock)
router.get("/vnpay_ipn", function (req, res, next) {
  let vnp_Params = req.query;
  let orderId = vnp_Params["vnp_TxnRef"];
  let rspCode = vnp_Params["vnp_ResponseCode"];

  let transaction = transactions[orderId];

  if (transaction) {
    if (rspCode == "00") {
      transaction.status = "success";
      res.status(200).json({ RspCode: "00", Message: "Success" });
    } else {
      transaction.status = "failed";
      res.status(200).json({ RspCode: "00", Message: "Success" });
    }
  } else {
    res.status(200).json({ RspCode: "01", Message: "Order not found" });
  }
});

// Helper function - Generate mock hash
function generateMockHash(orderId, amount, payDate) {
  let crypto = require("crypto");
  let data = orderId + "|" + amount + "|" + payDate;
  return crypto
    .createHash("sha256")
    .update(data)
    .digest("hex")
    .substring(0, 32);
}

// Helper function - Send order confirmation email and push notification
async function sendOrderConfirmationNotification(transaction, orderId, amount) {
  try {
    // Lấy email từ transaction - BẮT BUỘC phải có
    let customerEmail = transaction.customerEmail;
    let customerName = transaction.customerName || "Khách hàng";

    // Kiểm tra email có tồn tại không
    if (!customerEmail) {
      console.error("⚠️ Missing customerEmail in transaction:", orderId);
      throw new Error("Customer email is required");
    }

    console.log(`📧 Sending order confirmation to: ${customerEmail}`);

    // Tạo thông tin sản phẩm/dịch vụ
    let orderType = transaction.orderType || "other";
    let orderInfo = transaction.orderInfo || `Thanh toan cho ma GD: ${orderId}`;

    // Tạo items HTML dựa trên orderType
    let items = "";
    if (orderType === "topup") {
      items = `<tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">Nạp tiền điện thoại</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">${amount.toLocaleString(
          "vi-VN"
        )} VND</td>
      </tr>`;
    } else {
      items = `<tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">Sản phẩm/Dịch vụ</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">${amount.toLocaleString(
          "vi-VN"
        )} VND</td>
      </tr>`;
    }

    // Gọi API backend để gửi email
    let postData = JSON.stringify({
      email: customerEmail,
      customerName: customerName,
      orderId: orderId,
      orderCode: orderId,
      totalAmount: amount,
      paymentMethod:
        transaction.bankCode === "INTCARD"
          ? "Thẻ quốc tế"
          : transaction.bankCode === "VNBANK"
          ? "Thẻ nội địa"
          : "VNPay",
      orderDate: moment().format("DD/MM/YYYY HH:mm:ss"),
      orderInfo: orderInfo,
      orderType: orderType,
      items: items,
    });

    let options = {
      hostname: "localhost",
      port: 8081, // Backend port (Java Spring Boot)
      path: "/api/payment-notifications/send-order-confirmation",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData),
      },
    };

    // ⚡ Thêm Authorization header nếu có token
    if (transaction.authToken) {
      options.headers["Authorization"] = `Bearer ${transaction.authToken}`;
      console.log("🔐 Using auth token for email request");
      console.log(
        `🔑 Token preview: ${transaction.authToken.substring(0, 20)}...`
      );
    } else {
      console.warn("⚠️ No auth token available for email request");
    }

    console.log(
      "📤 Sending email request to:",
      `http://${options.hostname}:${options.port}${options.path}`
    );

    return new Promise((resolve, reject) => {
      let req = http.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          if (res.statusCode === 200) {
            console.log("✅ Order confirmation email sent successfully");
            resolve(JSON.parse(data));
          } else if (res.statusCode === 401) {
            // Backend yêu cầu authentication - bỏ qua, không ảnh hưởng thanh toán
            console.warn(
              "⚠️ Email API requires authentication (401) - skipping email"
            );
            console.warn("⚠️ Response:", data);
            console.warn("💡 Possible issues:");
            console.warn("   - Backend not running on port 8081");
            console.warn("   - Token expired or invalid");
            console.warn("   - Endpoint requires different authentication");
            resolve({ success: false, message: "Authentication required" });
          } else {
            console.error("⚠️ Failed to send email:", res.statusCode, data);
            reject(new Error(`HTTP ${res.statusCode}: ${data}`));
          }
        });
      });

      // Timeout sau 5s để không block thanh toán
      req.setTimeout(5000, () => {
        console.error("⚠️ Email request timeout - backend may be offline");
        req.destroy();
        reject(new Error("Request timeout"));
      });

      req.on("error", (error) => {
        console.error("Error sending email:", error);
        reject(error);
      });

      req.write(postData);
      req.end();
    });
  } catch (error) {
    console.error("Error in sendOrderConfirmationNotification:", error);
    throw error;
  }
}

// API endpoint để đăng ký deviceToken cho email
// App mobile/web sẽ gọi API này khi user login
router.post("/register_device_token", function (req, res, next) {
  const email = req.body.email;
  const deviceToken = req.body.deviceToken;

  if (!email || !deviceToken) {
    return res.status(400).json({
      success: false,
      message: "Email và deviceToken là bắt buộc",
    });
  }

  // Lưu mapping email -> deviceToken
  deviceTokensByEmail[email] = deviceToken;

  console.log(`Registered deviceToken for email: ${email}`);
  console.log(
    `Total registered devices: ${Object.keys(deviceTokensByEmail).length}`
  );

  res.json({
    success: true,
    message: "Device token đã được đăng ký thành công",
    email: email,
  });
});

// API endpoint để xóa deviceToken (khi user logout)
router.post("/unregister_device_token", function (req, res, next) {
  const email = req.body.email;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email là bắt buộc",
    });
  }

  if (deviceTokensByEmail[email]) {
    delete deviceTokensByEmail[email];
    console.log(`Unregistered deviceToken for email: ${email}`);
    res.json({
      success: true,
      message: "Device token đã được xóa thành công",
    });
  } else {
    res.json({
      success: false,
      message: "Không tìm thấy device token cho email này",
    });
  }
});

module.exports = router;
