document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 行動版導覽選單切換 (Hamburger Menu)
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('open');
            });
        });
    }

    // 2. 滾動時導覽列陰影效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. 當前時間與內用/尖峰動態提醒
    const updateDiningNotice = () => {
        const noticeArea = document.getElementById('diningNotice');
        if (!noticeArea) return;

        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const timeInMinutes = hours * 60 + minutes;

        const peakStart = 7 * 60;
        const peakEnd = 9 * 60 + 30;
        const closingTime = 14 * 60;

        if (timeInMinutes >= peakStart && timeInMinutes <= peakEnd) {
            noticeArea.innerHTML = `
                <div class="status-banner banner-peak">
                    🔥 <strong>當前為早餐尖峰時段 (07:00-09:30)</strong>：內用限時 40-50 分鐘，歡迎使用「小螞蟻速取口」快速外帶！
                </div>
            `;
        } else if (timeInMinutes > peakEnd && timeInMinutes <= closingTime) {
            noticeArea.innerHTML = `
                <div class="status-banner banner-relaxed">
                    ☕ <strong>當前為悠閒慢活時段</strong>：內用限時 70 分鐘，歡迎至靠窗樹洞區充電放鬆！
                </div>
            `;
        } else {
            noticeArea.innerHTML = `
                <div class="status-banner banner-closed">
                    🌙 <strong>今日已打烊</strong>：明日營業時間為 07:00 - 14:00，期待早晨為您服務！
                </div>
            `;
        }
    };

    updateDiningNotice();

    // 4. 菜單分類切換篩選 (Menu Filter)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 5. 「小螞蟻速取口」預約彈出視窗 (Modal)
    const modal = document.getElementById('pickupModal');
    const openModalBtns = document.querySelectorAll('.btn-pickup-open');
    const closeModalBtn = document.getElementById('closeModal');
    const pickupForm = document.getElementById('pickupForm');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (modal) modal.classList.add('show');
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    if (pickupForm) {
        pickupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const time = document.getElementById('pickupTime').value;
            const name = document.getElementById('pickupName').value;
            
            alert(`🎉 預約成功！\n感謝 ${name}，我們已為您安排於 ${time} 至「小螞蟻速取口」領取餐點。`);
            modal.classList.remove('show');
            pickupForm.reset();
        });
    }
});
