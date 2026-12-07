document.addEventListener('DOMContentLoaded', function() {
    const filterGroups = document.querySelectorAll('.filter-group');
    const archiveItems = document.querySelectorAll('.archive-item-link');

    filterGroups.forEach(group => {
        const buttons = group.querySelectorAll('.filter-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // 1. 切換該群組內的 active 樣式
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // 2. 取得目前被選中的 Category 與 Year 數值
                const activeCategory = document.querySelector('.filter-group[data-group="category"] .filter-btn.active').getAttribute('data-value');
                const activeYear = document.querySelector('.filter-group[data-group="year"] .filter-btn.active').getAttribute('data-value');

                // 3. 執行交集 (AND) 篩選邏輯
                archiveItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    const itemYear = item.getAttribute('data-year');

                    const matchesCategory = (activeCategory === 'all' || itemCategory === activeCategory);
                    const matchesYear = (activeYear === 'all' || itemYear === activeYear);

                    if (matchesCategory && matchesYear) {
                        item.classList.remove('hide');
                    } else {
                        item.classList.add('hide');
                    }
                });
            });
        });
    });

    // 手機版漢堡選單開關
    const mobileToggleBtn = document.querySelector('.mobile-filter-toggle-btn');
    const archiveSidebar = document.getElementById('archiveSidebarMenu');

    if (mobileToggleBtn && archiveSidebar) {
        mobileToggleBtn.addEventListener('click', () => {
            const isOpen = archiveSidebar.classList.toggle('is-open');
            mobileToggleBtn.setAttribute('aria-expanded', isOpen);
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".photo-4X4-grid-container[data-count],.photo-2X2-grid-container[data-count],.photo-6X6-grid-container[data-count]").forEach((container) => {
    const folder = container.dataset.folder;
    const prefix = container.dataset.prefix;
    const ext = container.dataset.ext || "jpg";
    const count = Number(container.dataset.count) || 0;

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= count; i++) {
      const img = document.createElement("img");
      img.src = `${folder}/${prefix}${i}.${ext}`;
      img.alt = `pic-${i}`;
      img.className = `grid-image pic-${i}`;
      img.loading = "lazy";
      fragment.appendChild(img);
    }

    container.appendChild(fragment);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // 針對專屬的影片容器（可依你的新 class 名稱自由調整選擇器）
  document.querySelectorAll(".video-6X6-grid-container[data-count], .video-4X4-grid-container[data-count], .video-2X2-grid-container[data-count], .photo-video-grid-container[data-count]").forEach((container) => {
    const folder = (container.dataset.folder || "").replace(/\/+$/, "");
    const prefix = container.dataset.prefix ?? "";
    const ext = (container.dataset.ext || "mp4").replace(/^\./, "").toLowerCase();
    const count = Number(container.dataset.count) || 0;
    const padLength = Number(container.dataset.pad) || 2; // 預設 2 位數補零：01, 02, 03

    if (!folder || count <= 0) return;

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= count; i++) {
      const indexStr = padLength > 0 ? String(i).padStart(padLength, "0") : String(i);
      const video = document.createElement("video");

      video.src = `${folder}/${prefix}${indexStr}.${ext}`;
      video.className = `grid-image grid-video video-${i}`;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;       // 瀏覽器限制：自動播放必須靜音
      video.playsInline = true; // 避免手機版自動全螢幕
      video.preload = "metadata";

      fragment.appendChild(video);
    }

    container.appendChild(fragment);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const archiveImages = document.querySelectorAll(".archive-media-box .grid-image");

  const applyOrientationClass = (img) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    img.classList.remove("is-landscape", "is-portrait");
    if (img.naturalWidth >= img.naturalHeight) {
      img.classList.add("is-landscape");
    } else {
      img.classList.add("is-portrait");
    }
  };

  archiveImages.forEach((img) => {
    if (img.complete) {
      applyOrientationClass(img);
    } else {
      img.addEventListener("load", () => applyOrientationClass(img), { once: true });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".project-media-link").forEach((link) => {
    const video = link.querySelector(".grid-video");
    if (!video) return; // 沒有影片的專案直接跳過

    link.addEventListener("mouseenter", () => {
      video.play().catch(() => {});
    });

    link.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0; // 若想保留暫停當下的畫面，可刪除此行
    });
  });
});

//限制我的專案描述文字的長度，當偵測到單行單字數小於 6 個時，加寬為 3 欄
function updateDescriptionWidth() {
  const isDesktop = window.innerWidth > 1000;
  const descriptions = document.querySelectorAll('.project-description');

  descriptions.forEach((el) => {
    // 1. 先移除 3fr，讓元素回到預設 2fr 狀態量測
    el.classList.remove('is-short-line');
    if (!isDesktop) return;

    const textNode = el.firstChild;
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;

    const rawText = textNode.textContent;
    const trimmedText = rawText.trim();
    if (!trimmedText) return;

    const words = trimmedText.split(/\s+/);
    // 簡介很短的段落（例如總字數 <= 12）不需要為了防過高而擴展成 3fr
    if (words.length <= 12) return;

    const colRect = el.getBoundingClientRect();
    const isNarrowColumn = colRect.width > 0 && colRect.width < 220;

    // 2. 計算 2fr 狀態下的實際行數
    const range = document.createRange();
    let searchFrom = 0;
    let currentLineTop = null;
    let lineCount = 0;

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const startIdx = rawText.indexOf(word, searchFrom);
      if (startIdx === -1) continue;

      const endIdx = startIdx + word.length;
      searchFrom = endIdx;

      range.setStart(textNode, startIdx);
      range.setEnd(textNode, endIdx);

      const rect = range.getBoundingClientRect();
      if (!rect || rect.height === 0) continue;

      if (currentLineTop === null || Math.abs(rect.top - currentLineTop) > 2) {
        currentLineTop = rect.top;
        lineCount += 1;
      }
    }

    // 3. 只有當 2fr 寬度變窄且段落被拉得太高（超過 8 行）時，才切到 3fr
    if (isNarrowColumn && lineCount > 8) {
      el.classList.add('is-short-line');
    }
  });
}

let resizeRafId = null;
function scheduleDescriptionWidthUpdate() {
  if (resizeRafId !== null) {
    cancelAnimationFrame(resizeRafId);
  }
  resizeRafId = requestAnimationFrame(() => {
    resizeRafId = null;
    updateDescriptionWidth();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateDescriptionWidth);
} else {
  updateDescriptionWidth();
}

window.addEventListener('load', updateDescriptionWidth);
window.addEventListener('resize', scheduleDescriptionWidthUpdate);