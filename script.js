/* ============================================
   机动战士高达 - MOBILE SUIT GUNDAM
   JavaScript 交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollReveal();
    initSmoothScroll();
    initMobileMenu();
    initCardHoverEffect();
    initStatCounter();
    initDetailButtons();
});

/* --- 导航栏滚动效果 --- */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // 导航栏阴影
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 高亮当前区块对应的导航链接
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* --- 滚动入场动画 --- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.intro-text-block, .intro-visual, .stat-item, .series-card'
    );

    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* --- 平滑滚动（nav 链接） --- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* --- 移动端菜单 --- */
function initMobileMenu() {
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // 点击链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // 点击外部关闭
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        }
    });
}

/* --- 卡片悬停 3D 倾斜效果 --- */
function initCardHoverEffect() {
    const cards = document.querySelectorAll('.ms-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -6;  // -6 到 6 度
            const rotateY = (x - centerX) / centerX * 6;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
            `;

            // 光泽效果跟随鼠标
            const glowX = (x / rect.width) * 100;
            const glowY = (y / rect.height) * 100;
            card.style.background = `
                radial-gradient(circle at ${glowX}% ${glowY}%,
                    rgba(255,255,255,0.06) 0%,
                    transparent 50%),
                linear-gradient(180deg, #14141c 0%, #1a1a24 100%)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.background = '';
        });
    });
}

/* --- 数字递增动画 --- */
function initStatCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateNumber = (el) => {
        const text = el.textContent;
        const match = text.match(/^(\d+)(\+?)$/);

        if (match) {
            const target = parseInt(match[1], 10);
            const suffix = match[2];
            const duration = 1500;
            const startTime = performance.now();

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // easeOutExpo
                const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

                const current = Math.floor(eased * target);
                el.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            };

            requestAnimationFrame(update);
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
}

/* --- 机体详细设定数据 --- */
const msDetails = {
    rx78: {
        name: 'RX-78-2 GUNDAM',
        series: '机动战士高达 (UC.0079)',
        faction: 'efsf',
        factionName: '地球联邦军 E.F.S.F.',
        height: '18.5m',
        weight: '43.4t（本体）/ 60.0t（全备）',
        armor: '月神钛合金（Lunar Titanium）',
        power: '米诺夫斯基核融合炉 1,380kW',
        thrust: '55,500kg',
        armament: '光束步枪、光束军刀×2、头部火神炮×2、超级火箭炮、盾牌',
        pilot: '阿姆罗·雷',
        summary: '地球联邦军开发的泛用型试作MS，"V作战"核心产物。搭载学习型电脑，可在战斗中不断成长。凭借月神钛合金装甲和光束步枪压倒吉翁军扎古，被称为"联邦的白色恶魔"。'
    },
    zaku: {
        name: 'MS-06 ZAKU II',
        series: '机动战士高达 (UC.0079)',
        faction: 'zeon',
        factionName: '吉翁公国军 ZEON',
        height: '17.5m',
        weight: '58.1t（本体）/ 73.3t（全备）',
        armor: '超高张力钢（Super Hard Steel）',
        power: '米诺夫斯基核融合炉 951kW',
        thrust: '43,000kg',
        armament: '120mm机枪、热能斧、肩盾、280mm火箭炮、手榴弹',
        pilot: '夏亚·阿兹纳布尔',
        summary: '吉翁公国军的主力量产型MS，宇宙世纪最经典的量产机。生产数量超过4,000台，奠定了MS作为宇宙战争主角的地位。夏亚专用机为红色涂装，速度提升约30%。'
    },
    freedom: {
        name: 'ZGMF-X10A FREEDOM GUNDAM',
        series: '机动战士高达SEED (C.E.71)',
        faction: 'orb',
        factionName: '三舰同盟 / 奥布 T.S.A.',
        height: '18.03m',
        weight: '71.5t',
        armor: 'Phase Shift 装甲（相转移装甲）',
        power: '核动力引擎（Neutron Jammer Canceler搭载）',
        thrust: '不明（高机动·大気圏内飞行可）',
        armament: '光束步枪、光束军刀×2、等离子收束光束炮×2、高能光束炮×2、盾牌、M100 "Balaena" 等离子炮×2',
        pilot: '基拉·大和',
        summary: 'ZAFT开发的核动力MS，搭载反中子干扰装置，拥有近乎无限的能源供应。以压倒性的火力与机动性著称，"自由之翼"之名响彻战场。基拉·大和以此机执行终结核武的信念。'
    }
};

/* --- 详情弹窗 --- */
function initDetailButtons() {
    const overlay = document.getElementById('msModalOverlay');
    const modalBg = document.getElementById('msModalBg');
    const modalBody = document.getElementById('msModalBody');
    const closeBtn = document.getElementById('msModalClose');
    const buttons = document.querySelectorAll('.card-detail-btn');

    // 关闭弹窗
    function closeModal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const key = btn.getAttribute('data-ms-key');
            const ms = msDetails[key];
            if (!ms) return;

            // 设置阵营背景
            modalBg.className = 'ms-modal-bg';
            modalBg.classList.add(`faction-${ms.faction}`);

            // 构建内容
            modalBody.innerHTML = `
                <span class="modal-code">${ms.name.split(' ')[0]}</span>
                <h2 class="modal-name">${ms.name}</h2>
                <p class="modal-series">出自：${ms.series}　|　所属：${ms.factionName}</p>
                <div class="modal-divider">
                    <span class="md-line"></span>
                    <span class="md-diamond">◆</span>
                    <span class="md-line"></span>
                </div>
                <div class="modal-specs">
                    <div class="modal-spec">
                        <span class="m-label">身　　高</span>
                        <span class="m-val">${ms.height}</span>
                    </div>
                    <div class="modal-spec">
                        <span class="m-label">重　　量</span>
                        <span class="m-val">${ms.weight}</span>
                    </div>
                    <div class="modal-spec">
                        <span class="m-label">装甲材质</span>
                        <span class="m-val">${ms.armor}</span>
                    </div>
                    <div class="modal-spec">
                        <span class="m-label">动力来源</span>
                        <span class="m-val">${ms.power}</span>
                    </div>
                    <div class="modal-spec">
                        <span class="m-label">推　　力</span>
                        <span class="m-val">${ms.thrust}</span>
                    </div>
                    <div class="modal-spec">
                        <span class="m-label">驾 驶 员</span>
                        <span class="m-val">${ms.pilot}</span>
                    </div>
                </div>
                <div class="modal-armament">
                    <span class="m-label">武装配置</span>
                    <span class="m-val">${ms.armament}</span>
                </div>
                <div class="modal-summary">${ms.summary}</div>
            `;

            // 显示弹窗
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
}
