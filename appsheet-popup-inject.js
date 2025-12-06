(function () {
  "use strict";

  // ============================================
  // 🎯 SCRIPT NHÚNG IFRAME POPUP VÀO APP SHEET
  // ============================================
  console.log("🚀 USER SCRIPT APP SHEET ĐÃ KHỞI ĐỘNG trên:", location.href);

  // ============================================
  // CẤU HÌNH
  // ============================================
  const TARGET_TESTID = "view_chi_tiet_cua_ma_mau"; // data-testid của button
  const MODAL_ID = "custom-iframe-modal";

  // ============================================
  // TẠO POPUP MODAL
  // ============================================
  function createModal(iframeUrl) {
    // Validate URL
    if (!iframeUrl) {
      console.error("❌ Không tìm thấy URL để nhúng iframe");
      alert("Không tìm thấy đường dẫn chi tiết. Vui lòng thử lại.");
      return;
    }

    console.log("🔗 URL sẽ nhúng vào iframe:", iframeUrl);

    // Kiểm tra xem modal đã tồn tại chưa
    let existingModal = document.getElementById(MODAL_ID);
    if (existingModal) {
      existingModal.style.display = "flex"; // Hiển thị lại nếu đã ẩn
      const iframe = existingModal.querySelector("iframe");
      if (iframe) {
        // Reload iframe với URL mới và cache buster
        iframe.src =
          iframeUrl + (iframeUrl.includes("?") ? "&" : "?") + "_=" + Date.now();
      }
      console.log("✅ Modal đã tồn tại — cập nhật URL mới");
      return;
    }

    // Tạo overlay (nền mờ)
    const overlay = document.createElement("div");
    overlay.id = MODAL_ID;
    overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.7);
			z-index: 99999;
			display: flex;
			align-items: center;
			justify-content: center;
			animation: fadeIn 0.3s ease;
		`;

    // Tạo container modal
    const modalBox = document.createElement("div");
    modalBox.style.cssText = `
			position: relative;
			width: calc(100% - 40px);
			max-width: calc(100% - 40px);
			height: 90%;
			background: white;
			border-radius: 12px;
			box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
			overflow: hidden;
			animation: slideIn 0.3s ease;
		`;

    // Tạo header với nút đóng
    const header = document.createElement("div");
    header.style.cssText = `
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 15px 20px;
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			color: white;
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
		`;

    const title = document.createElement("h3");
    title.textContent = "Xem chi tiết chỉ tiêu";
    title.style.cssText = `
			margin: 0;
			font-size: 18px;
			font-weight: 600;
		`;

    const closeBtn = document.createElement("button");
    closeBtn.innerHTML = "✕";
    closeBtn.style.cssText = `
			background: rgba(255, 255, 255, 0.2);
			border: none;
			color: white;
			width: 32px;
			height: 32px;
			border-radius: 50%;
			font-size: 20px;
			cursor: pointer;
			transition: all 0.2s;
			display: flex;
			align-items: center;
			justify-content: center;
		`;
    closeBtn.onmouseover = () => {
      closeBtn.style.background = "rgba(255, 255, 255, 0.3)";
      closeBtn.style.transform = "rotate(90deg)";
    };
    closeBtn.onmouseout = () => {
      closeBtn.style.background = "rgba(255, 255, 255, 0.2)";
      closeBtn.style.transform = "rotate(0deg)";
    };

    // Đóng modal khi click nút X
    closeBtn.onclick = function () {
      overlay.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => {
        overlay.style.display = "none";
      }, 300);
    };

    header.appendChild(title);
    header.appendChild(closeBtn);

    // Tạo iframe container
    const iframeContainer = document.createElement("div");
    iframeContainer.style.cssText = `
			width: 100%;
			height: calc(100% - 62px);
			position: relative;
			background: #f5f5f5;
		`;

    // Tạo loading spinner
    const loader = document.createElement("div");
    loader.style.cssText = `
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 50px;
			height: 50px;
			border: 4px solid #f3f3f3;
			border-top: 4px solid #667eea;
			border-radius: 50%;
			animation: spin 1s linear infinite;
		`;
    iframeContainer.appendChild(loader);

    // Tạo iframe
    const iframe = document.createElement("iframe");
    iframe.src = iframeUrl;
    iframe.style.cssText = `
			width: 100%;
			height: 100%;
			border: none;
			display: block;
		`;

    // Ẩn loader khi iframe load xong
    iframe.onload = function () {
      loader.style.display = "none";
      console.log("🌍 Iframe đã load xong:", iframeUrl);
    };

    iframeContainer.appendChild(iframe);

    // Ghép các phần tử
    modalBox.appendChild(header);
    modalBox.appendChild(iframeContainer);
    overlay.appendChild(modalBox);

    // Thêm CSS animations
    const style = document.createElement("style");
    style.textContent = `
			@keyframes fadeIn {
				from { opacity: 0; }
				to { opacity: 1; }
			}
			@keyframes fadeOut {
				from { opacity: 1; }
				to { opacity: 0; }
			}
			@keyframes slideIn {
				from { transform: scale(0.9) translateY(-20px); opacity: 0; }
				to { transform: scale(1) translateY(0); opacity: 1; }
			}
			@keyframes spin {
				0% { transform: translate(-50%, -50%) rotate(0deg); }
				100% { transform: translate(-50%, -50%) rotate(360deg); }
			}
		`;
    document.head.appendChild(style);

    // Đóng modal khi click overlay (ngoài modal box)
    overlay.onclick = function (e) {
      if (e.target === overlay) {
        overlay.style.animation = "fadeOut 0.3s ease";
        setTimeout(() => {
          overlay.style.display = "none";
        }, 300);
      }
    };

    // Thêm vào body
    document.body.appendChild(overlay);
    console.log("✅ Modal popup đã được tạo và hiển thị");
  }

  // ============================================
  // LẤY URL TỪ BUTTON
  // ============================================
  function getUrlFromButton(button) {
    // Thứ tự ưu tiên: aria-label > title > textContent
    let url =
      button.getAttribute("aria-label") ||
      button.getAttribute("title") ||
      button.querySelector(".GenericActionButton__text")?.textContent?.trim() ||
      button.querySelector(".sr-only")?.textContent?.trim();

    // Decode HTML entities nếu có (&amp; -> &)
    if (url) {
      const textarea = document.createElement("textarea");
      textarea.innerHTML = url;
      url = textarea.value;
    }

    console.log("📎 URL được lấy từ button:", url);
    return url;
  }

  // ============================================
  // GẮN SỰ KIỆN VÀO BUTTON
  // ============================================
  function attachClickHandler() {
    console.log("🔍 Đang tìm button với data-testid:", TARGET_TESTID);

    // Tìm tất cả button theo data-testid
    const buttons = document.querySelectorAll(
      `[data-testid="${TARGET_TESTID}"]`
    );

    if (buttons.length > 0) {
      console.log(`✅ Tìm thấy ${buttons.length} button(s)`);

      buttons.forEach((button) => {
        if (!button._modalBound) {
          button.addEventListener(
            "click",
            function (e) {
              e.preventDefault();
              e.stopPropagation();

              // Lấy URL động từ button được click
              const url = getUrlFromButton(button);
              console.log("🔥 Button clicked — mở modal popup với URL:", url);
              createModal(url);
            },
            true
          );

          button._modalBound = true;
        }
      });

      console.log("🔗 Đã gắn sự kiện click vào tất cả button");
      return true;
    }

    return false;
  }

  // ============================================
  // DELEGATED CLICK HANDLER (DỰ PHÒNG)
  // ============================================
  document.addEventListener(
    "click",
    function (e) {
      const target = e.target.closest(`[data-testid="${TARGET_TESTID}"]`);
      if (target) {
        e.preventDefault();
        e.stopPropagation();

        // Lấy URL động từ button được click
        const url = getUrlFromButton(target);
        console.log(
          "🎯 Delegated click detected — mở modal popup với URL:",
          url
        );
        createModal(url);
      }
    },
    true
  );

  // ============================================
  // TỰ ĐỘNG TÌM VÀ GẮN SỰ KIỆN
  // ============================================
  // Polling để tìm button
  const pollInterval = setInterval(() => {
    console.log("⏳ Polling tìm button...");
    if (attachClickHandler()) {
      clearInterval(pollInterval);
      console.log("⏹️ Dừng polling — đã tìm thấy button");
    }
  }, 1000);

  // MutationObserver để theo dõi thay đổi DOM
  const observer = new MutationObserver(() => {
    console.log("🔎 DOM changed — thử tìm button");
    if (attachClickHandler()) {
      observer.disconnect();
      clearInterval(pollInterval);
      console.log("🔍 MutationObserver tìm thấy button");
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // Thử gắn ngay nếu DOM đã sẵn sàng
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      console.log("📄 DOM loaded");
      attachClickHandler();
    });
  } else {
    attachClickHandler();
  }

  // Hỗ trợ phím ESC để đóng modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const modal = document.getElementById(MODAL_ID);
      if (modal && modal.style.display !== "none") {
        modal.style.animation = "fadeOut 0.3s ease";
        setTimeout(() => {
          modal.style.display = "none";
        }, 300);
      }
    }
  });

  console.log(
    "🚀 Script đã khởi tạo — đang theo dõi button với data-testid:",
    TARGET_TESTID
  );
})();
