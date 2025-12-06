# moi_truong_cdn

AppSheet Popup Iframe Injector - CDN hosted on Vercel

## Mô tả

Script tự động nhúng iframe popup vào website AppSheet khi click vào button với `data-testid="view_chi_tiet_cua_ma_mau"`.

## Tính năng

- ✅ Popup modal responsive với animation mượt mà
- ✅ Lấy URL động từ `aria-label` của button
- ✅ Hỗ trợ đóng popup bằng: nút X, click overlay, phím ESC
- ✅ Loading spinner khi iframe đang tải
- ✅ Tự động tìm và gắn sự kiện vào button (MutationObserver + Polling)
- ✅ CORS friendly - có thể load từ CDN

## Sử dụng

### Cách 1: Nhúng trực tiếp (355 dòng)
Copy toàn bộ nội dung file `appsheet-popup-inject.js` vào extension User JavaScript and CSS.

### Cách 2: Load từ CDN (15 dòng)
Copy nội dung file `cdn-loader.js` vào extension, sau đó update URL CDN.

---

# Hướng dẫn deploy script lên Vercel CDN

## Bước 1: Chuẩn bị file cấu trúc

Tạo cấu trúc thư mục như sau:
```
your-project/
├── public/
│   └── appsheet-popup-inject.js
└── vercel.json
```

## Bước 2: Tạo file vercel.json

```json
{
  "headers": [
    {
      "source": "/appsheet-popup-inject.js",
      "headers": [
        {
          "key": "Access-Control-Allow-Origin",
          "value": "*"
        },
        {
          "key": "Content-Type",
          "value": "application/javascript; charset=utf-8"
        },
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600, must-revalidate"
        }
      ]
    }
  ]
}
```

## Bước 3: Deploy lên Vercel

### Cách 1: Qua Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Cách 2: Qua GitHub + Vercel Dashboard
1. Push code lên GitHub repository
2. Vào https://vercel.com/new
3. Import repository
4. Deploy

## Bước 4: Sử dụng CDN

Sau khi deploy, bạn sẽ có link CDN dạng:
```
https://your-project.vercel.app/appsheet-popup-inject.js
```

## Bước 5: Nhúng vào extension User JavaScript and CSS

**Cách 1: Load script từ CDN**
```javascript
(function() {
  const script = document.createElement('script');
  script.src = 'https://your-project.vercel.app/appsheet-popup-inject.js';
  script.type = 'text/javascript';
  document.head.appendChild(script);
})();
```

**Cách 2: Sử dụng import (nếu extension hỗ trợ)**
```javascript
import('https://your-project.vercel.app/appsheet-popup-inject.js');
```

**Cách 3: Fetch và eval (không khuyến khích)**
```javascript
(async function() {
  const response = await fetch('https://your-project.vercel.app/appsheet-popup-inject.js');
  const code = await response.text();
  eval(code);
})();
```

## Lưu ý quan trọng

1. **CORS**: File `vercel.json` đã cấu hình CORS cho phép mọi domain truy cập
2. **Cache**: Script sẽ được cache 1 giờ để tăng tốc độ load
3. **Update**: Mỗi lần cập nhật code, deploy lại lên Vercel
4. **Custom Domain**: Có thể dùng domain riêng thay vì `.vercel.app`

## Ví dụ hoàn chỉnh trong extension

```javascript
// Paste vào phần JavaScript của extension User JavaScript and CSS

(function() {
  'use strict';
  
  // Kiểm tra xem script đã được load chưa
  if (window.__APPSHEET_POPUP_LOADED__) {
    console.log('Script đã được load trước đó');
    return;
  }
  
  window.__APPSHEET_POPUP_LOADED__ = true;
  
  // Load script từ CDN
  const script = document.createElement('script');
  script.src = 'https://your-project.vercel.app/appsheet-popup-inject.js';
  script.type = 'text/javascript';
  script.async = true;
  
  script.onload = function() {
    console.log('✅ Script CDN đã load thành công');
  };
  
  script.onerror = function() {
    console.error('❌ Không thể load script từ CDN');
  };
  
  document.head.appendChild(script);
})();
```

## Alternative: Sử dụng GitHub Pages (miễn phí)

Nếu không muốn dùng Vercel, có thể dùng GitHub Pages:

1. Tạo repo GitHub
2. Bật GitHub Pages trong Settings
3. Upload file `appsheet-popup-inject.js`
4. Truy cập qua: `https://username.github.io/repo-name/appsheet-popup-inject.js`
