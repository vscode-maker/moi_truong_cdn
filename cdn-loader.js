// ============================================
// CDN LOADER - Nhúng vào extension User JavaScript and CSS
// ============================================
// Copy toàn bộ code này và paste vào phần JavaScript của extension

(function() {
  'use strict';
  
  // ============================================
  // CẤU HÌNH CDN
  // ============================================
  const CDN_URL = 'https://your-project.vercel.app/appsheet-popup-inject.js';
  // Thay 'your-project' bằng tên project Vercel của bạn sau khi deploy
  
  // ============================================
  // KIỂM TRA SCRIPT ĐÃ LOAD
  // ============================================
  if (window.__APPSHEET_POPUP_LOADED__) {
    console.log('⚠️ Script popup đã được load trước đó');
    return;
  }
  
  window.__APPSHEET_POPUP_LOADED__ = true;
  console.log('🚀 Đang tải script popup từ CDN...');
  
  // ============================================
  // LOAD SCRIPT TỪ CDN
  // ============================================
  const script = document.createElement('script');
  script.src = CDN_URL;
  script.type = 'text/javascript';
  script.async = true;
  script.crossOrigin = 'anonymous';
  
  // Callback khi load thành công
  script.onload = function() {
    console.log('✅ Script popup đã load thành công từ CDN');
  };
  
  // Callback khi load thất bại
  script.onerror = function() {
    console.error('❌ Không thể load script từ CDN:', CDN_URL);
    console.error('Vui lòng kiểm tra:');
    console.error('1. URL CDN có đúng không?');
    console.error('2. Vercel project đã deploy chưa?');
    console.error('3. CORS đã được cấu hình chưa?');
  };
  
  // Thêm script vào head
  (document.head || document.documentElement).appendChild(script);
  
})();
