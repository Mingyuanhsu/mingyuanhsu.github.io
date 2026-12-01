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
  document.querySelectorAll(".photo-4X4-grid-container[data-count],.photo-2X2-grid-container[data-count]").forEach((container) => {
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