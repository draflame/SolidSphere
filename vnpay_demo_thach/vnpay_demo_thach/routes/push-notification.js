/**
 * Push Notification Service using Firebase Cloud Messaging (FCM)
 * 
 * Setup instructions:
 * 1. Create Firebase project at https://console.firebase.google.com/
 * 2. Go to Project Settings > Service Accounts
 * 3. Generate new private key and save as config/firebase-service-account.json
 * 4. Install: npm install firebase-admin
 */

const admin = require('firebase-admin');
const path = require('path');

// Initialize Firebase Admin SDK
let initialized = false;

function initializeFirebase() {
  if (initialized) return;
  
  try {
    const serviceAccountPath = path.join(__dirname, '../config/firebase-service-account.json');
    const fs = require('fs');
    
    // Check if file exists
    if (!fs.existsSync(serviceAccountPath)) {
      console.log('⚠️  Firebase service account file not found at:', serviceAccountPath);
      console.log('📝 Please create the file by:');
      console.log('   1. Go to https://console.firebase.google.com/');
      console.log('   2. Select your project > Project Settings > Service Accounts');
      console.log('   3. Click "Generate New Private Key"');
      console.log('   4. Save the JSON file as: config/firebase-service-account.json');
      console.log('   5. Or copy from: config/firebase-service-account.json.example');
      console.log('📌 Push notifications will be disabled until Firebase is configured.');
      return;
    }
    
    const serviceAccount = require(serviceAccountPath);
    
    // Validate service account
    if (!serviceAccount.project_id || !serviceAccount.private_key) {
      console.error('❌ Invalid Firebase service account file. Missing required fields.');
      console.log('📝 Please check your firebase-service-account.json file.');
      return;
    }
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    
    initialized = true;
    console.log('Firebase Admin SDK initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize Firebase Admin SDK:', error.message);
    console.log('📝 Push notifications will be disabled. Please setup Firebase to enable.');
    console.log('💡 See PUSH_NOTIFICATION_SETUP.md for instructions.');
  }
}

/**
 * Send push notification to device token
 * @param {string} deviceToken - FCM device token
 * @param {string} title - Notification title
 * @param {string} body - Notification body
 * @param {object} data - Additional data payload
 */
async function sendPushNotification(deviceToken, title, body, data = {}) {
  if (!initialized) {
    initializeFirebase();
  }
  
  if (!initialized) {
    console.log('Firebase not initialized, skipping push notification');
    return { success: false, message: 'Firebase not configured' };
  }
  
  try {
    // Tạo message với format đẹp hơn, giống app thương mại điện tử
    const message = {
      notification: {
        title: title,
        body: body,
        imageUrl: data.imageUrl || null // Hỗ trợ hình ảnh sản phẩm
      },
      data: {
        ...data,
        click_action: 'FLUTTER_NOTIFICATION_CLICK',
        sound: 'default', // Âm thanh thông báo
        priority: 'high', // Ưu tiên cao
        channelId: 'order_notifications' // Channel ID cho Android
      },
      token: deviceToken,
      android: {
        priority: 'high',
        notification: {
          channelId: 'order_notifications',
          sound: 'default',
          priority: 'high',
          visibility: 'public',
          icon: 'ic_notification', // Icon thông báo
          color: '#4CAF50', // Màu xanh lá (thành công)
          imageUrl: data.imageUrl || null
        }
      },
      apns: {
        payload: {
          aps: {
            sound: 'default',
            badge: 1, // Badge số trên icon app
            category: 'ORDER_NOTIFICATION',
            'mutable-content': data.imageUrl ? 1 : 0 // Cho phép hiển thị hình ảnh
          }
        }
      }
    };
    
    // Xóa imageUrl khỏi notification nếu không có
    if (!data.imageUrl) {
      delete message.notification.imageUrl;
      if (message.android && message.android.notification) {
        delete message.android.notification.imageUrl;
      }
    }
    
    const response = await admin.messaging().send(message);
    console.log('Successfully sent push notification:', response);
    return { success: true, messageId: response };
    
  } catch (error) {
    console.error('❌ Error sending push notification:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Send push notification to multiple devices
 * @param {string[]} deviceTokens - Array of FCM device tokens
 * @param {string} title - Notification title
 * @param {string} body - Notification body
 * @param {object} data - Additional data payload
 */
async function sendPushNotificationToMultiple(deviceTokens, title, body, data = {}) {
  if (!initialized) {
    initializeFirebase();
  }
  
  if (!initialized) {
    console.log('Firebase not initialized, skipping push notification');
    return { success: false, message: 'Firebase not configured' };
  }
  
  try {
    const message = {
      notification: {
        title: title,
        body: body
      },
      data: {
        ...data,
        click_action: 'FLUTTER_NOTIFICATION_CLICK'
      }
    };
    
    const response = await admin.messaging().sendEachForMulticast({
      tokens: deviceTokens,
      ...message
    });
    
    console.log('Successfully sent push notifications:', response.successCount, 'successful,', response.failureCount, 'failed');
    return { 
      success: true, 
      successCount: response.successCount,
      failureCount: response.failureCount
    };
    
  } catch (error) {
    console.error('Error sending push notifications:', error);
    return { success: false, error: error.message };
  }
}

module.exports = {
  initializeFirebase,
  sendPushNotification,
  sendPushNotificationToMultiple
};

