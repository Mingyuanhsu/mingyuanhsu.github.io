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