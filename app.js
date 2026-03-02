/**
 * KINH DỊCH APP — Main Controller (v3 - Cleaned & Optimized)
 */

// ========== STATE ==========
let currentSection = 'home';
let selectedLines = [null, null, null, null, null, null]; // null instead of 0 to show progress
let currentHao = 0; // 0-5 (Hào 1 to 6)
let isChatting = false;
let isBeginnerMode = true;
let isTossing = false;
let selectedTopic = 'khac'; // Default topic
let divinationMethod = 'luchao'; // 'luchao' or 'maihua'
let isSimpleMode = false;

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Phase 1, 3, 4 initializations
    initHashRouting();
    initOnboarding();
    initBeginnerMode();
    initDivination();
    renderTopicSelector(); // New
    loadReadingHistory();
    initEventDelegation(); // Phase 5: Centralized event handling
    initDivinationControls(); // New helper to ensure all buttons work

    // Register PWA Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('SW Registered', reg))
                .catch(err => console.log('SW registration failed', err));
        });
    }

    console.log("Kinh Dich App Reborn - Deepmind Edition");
    // UI Initializations
    updateLogoSVG();
    initHeroVisuals();
    initHeroStats();
    renderHexagramsGrid();
    renderLessonProgress(); // Phase 4 Initial check

    // Background decoration
    const bg = document.getElementById('bg-trigrams');
    if (bg) {
        const trigramSymbols = ['☰', '☷', '☳', '☵', '☶', '☲', '☴', '☱'];
        for (let i = 0; i < 100; i++) {
            const span = document.createElement('span');
            span.textContent = trigramSymbols[Math.floor(Math.random() * trigramSymbols.length)];
            bg.appendChild(span);
        }
    }
});

function initHashRouting() {
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
}

function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
        goTo(hash, false); // false = don't update hash again
    }
}

function initHeroStats() {
    const stats = {
        'stat-books': { icon: 'book', text: '1,043 Sách' },
        'stat-hex': { icon: 'hex', text: '64 Quẻ' },
        'stat-lines': { icon: 'line', text: '384 Hào' },
        'stat-ai': { icon: 'ai', text: 'Lục Hào AI' }
    };
    for (const [id, data] of Object.entries(stats)) {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = `${getStatSVG(data.icon)} ${data.text}`;
        }
    }
}

function updateLogoSVG() {
    const logoContainer = document.querySelector('.yinyang');
    if (logoContainer) {
        logoContainer.innerHTML = getStatSVG('yinyang');
    }
}

function initHeroVisuals() {
    const ring = document.getElementById('bagua-ring');
    if (ring) {
        ring.innerHTML = `
            <div class="bagua-center">${getStatSVG('yinyang')}</div>
            <svg class="bagua-svg" viewBox="0 0 400 400">
                <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:var(--gold-light);stop-opacity:1" />
                        <stop offset="100%" style="stop-color:var(--gold);stop-opacity:1" />
                    </linearGradient>
                </defs>
                ${renderBaguaTrigrams()}
            </svg>
        `;
    }
}

function renderBaguaTrigrams() {
    const trigrams = [
        { s: '☰', n: 'Càn', a: -90 }, { s: '☴', n: 'Tốn', a: -45 },
        { s: '☲', n: 'Ly', n2: 'Nam', a: 0 }, { s: '☷', n: 'Khôn', a: 45 },
        { s: '☱', n: 'Đoài', a: 90 }, { s: '☳', n: 'Chấn', a: 135 },
        { s: '☵', n: 'Khảm', n2: 'Bắc', a: 180 }, { s: '☶', n: 'Cấn', a: 225 }
    ];
    return trigrams.map((t, i) => {
        const angle = (i * 45) * Math.PI / 180;
        const r = 160;
        const x = 200 + r * Math.cos(angle - Math.PI / 2);
        const y = 200 + r * Math.sin(angle - Math.PI / 2);
        return `
            <g class="bagua-trigram-node" transform="translate(${x}, ${y}) rotate(${i * 45})">
                <circle r="25" fill="var(--glass)" stroke="var(--gold-dim)" />
                <text y="8" font-size="24" text-anchor="middle" fill="var(--gold)">${t.s}</text>
            </g>
        `;
    }).join('');
}

function getStatSVG(type) {
    const svgs = {
        yinyang: `<svg viewBox="0 0 100 100" class="svg-icon">
            <path d="M50 5A45 45 0 0 1 50 95 A45 45 0 0 1 50 5" fill="white" stroke="var(--gold)" stroke-width="2"/>
            <path d="M50 5A22.5 22.5 0 0 1 50 50 A22.5 22.5 0 0 0 50 95 A45 45 0 0 1 50 5" fill="black"/>
            <circle cx="50" cy="27.5" r="7.5" fill="black"/>
            <circle cx="50" cy="72.5" r="7.5" fill="white"/>
        </svg>`,
        book: `<svg viewBox="0 0 24 24" class="svg-icon"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
        hex: `<svg viewBox="0 0 24 24" class="svg-icon"><path d="M12 2l-10 6 10 6 10-6-10-6zM2 12l10 6 10-6-10-6-10 6zM2 17l10 6 10-6-10-6-10 6z"/></svg>`,
        line: `<svg viewBox="0 0 24 24" class="svg-icon"><path d="M3 11h18v2H3z"/></svg>`,
        ai: `<svg viewBox="0 0 24 24" class="svg-icon"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.09-.36.14-.57.14s-.41-.05-.57-.14l-7.9-4.44c-.31-.17-.53-.5-.53-.88v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.09.36-.14.57-.14s.41.05.57.14l7.9 4.44c.31-.17.53.5.53.88v9zM12 4.15L4.5 8.35v7.3l7.5 4.22 7.5-4.22v-7.3L12 4.15z"/></svg>`
    };
    return svgs[type] || '';
}

function renderHexLinesSVG(symbol, isMoving = false) {
    const hex = HEXAGRAMS.find(h => h.symbol === symbol);
    if (!hex) return `<div class="hex-lines-error">?</div>`;

    const getBinary = (trigram) => {
        const bm = {
            '☰': '111', '☷': '000', '☳': '100', '☵': '010',
            '☶': '001', '☲': '101', '☴': '011', '☱': '110'
        };
        return bm[trigram] || '000';
    };

    const lowerBits = getBinary(hex.lower);
    const upperBits = getBinary(hex.upper);
    const bits = lowerBits + upperBits;

    return `<div class="hex-lines-container">
        ${bits.split('').map(bit =>
        `<div class="hex-line-svg ${bit === '1' ? 'line-yang' : 'line-yin'} ${isMoving ? 'line-moving' : ''}"></div>`
    ).reverse().join('')}
    </div>`;
}

// ========== EVENT DELEGATION (PHASE 5) ==========
function initEventDelegation() {
    document.body.addEventListener('click', (e) => {
        const target = e.target;

        // Navigation
        const navBtn = target.closest('.nav-btn');
        if (navBtn) {
            goTo(navBtn.dataset.section);
            const headerNav = document.getElementById('header-nav');
            if (headerNav) headerNav.classList.remove('active');
            return;
        }

        // Hexagram Cards
        const hexCard = target.closest('.hex-card');
        if (hexCard) {
            const id = parseInt(hexCard.dataset.id);
            if (id) openHexModal(id);
            return;
        }

        // Divination Actions
        // These are now handled by initDivinationControls for specific buttons
        // if (target.matches('#btn-toss') || target.closest('.coins-container')) {
        //     tossCoins();
        //     return;
        // }
        // if (target.matches('#btn-quick-random')) {
        //     quickRandom();
        //     return;
        // }
        // if (target.matches('#btn-reset-throw')) {
        //     resetThrow();
        //     return;
        // }
        // if (target.matches('#btn-interpret')) {
        //     interpretHexagram();
        //     return;
        // }
        // if (target.matches('#btn-share')) {
        //     shareResult();
        //     return;
        // }
        if (target.matches('#btn-clear-history')) {
            clearHistory();
            return;
        }

        // Modal Controls
        if (target.matches('.modal-close') || target.matches('#hex-modal')) {
            closeModal();
            return;
        }
        if (target.matches('.modal-tab-btn')) {
            const tab = target.dataset.tab;
            if (tab) switchModalTab(target, tab);
            return;
        }

        // Onboarding
        if (target.matches('.onboarding-next')) {
            const step = parseInt(target.dataset.next);
            nextOnboardingStep(step);
            return;
        }
        if (target.matches('.onboarding-close')) {
            closeOnboarding();
            return;
        }

        // Local navigation via data-section (for buttons/links)
        const secBtn = target.closest('[data-section]');
        if (secBtn && !target.closest('.nav-btn')) {
            goTo(secBtn.dataset.section);
            return;
        }

        // Domain Cards (Home)
        const domainCard = target.closest('.domain-card');
        if (domainCard) {
            const lesson = domainCard.dataset.lesson;
            goTo('learn');
            if (lesson) showLesson(lesson);
            return;
        }
        // Filters
        if (target.matches('.filter-btn')) {
            filterByElement(target, target.dataset.filter);
            return;
        }

        // Learning Path Items
        const pathItem = target.closest('.path-item');
        if (pathItem) {
            const lesson = pathItem.dataset.lesson;
            if (lesson) showLesson(lesson);
            return;
        }

        // Micro Explanations
        if (target.matches('.info-icon')) {
            const type = target.dataset.type || 'divination';
            showMicroExplanation(type);
            return;
        }
        if (target.matches('.micro-close')) {
            closeMicroExplanation();
            return;
        }
    });

    // Handle Search via input event delegation
    const searchBox = document.getElementById('hex-search');
    if (searchBox) {
        searchBox.addEventListener('input', (e) => filterHexagrams(e.target.value));
    }
}

function initDivinationControls() {
    document.getElementById('btn-toss')?.addEventListener('click', tossCoins);
    document.querySelector('.coins-container')?.addEventListener('click', tossCoins);
    document.getElementById('btn-quick-random')?.addEventListener('click', quickRandom);
    document.getElementById('btn-reset-throw')?.addEventListener('click', resetThrow);
    document.getElementById('btn-interpret')?.addEventListener('click', interpretHexagram);
    document.getElementById('btn-share')?.addEventListener('click', shareResult);
    document.getElementById('method-luchao')?.addEventListener('click', () => switchDivinationMethod('luchao'));
    document.getElementById('method-maihua')?.addEventListener('click', () => switchDivinationMethod('maihua'));
    document.getElementById('btn-divine-maihua')?.addEventListener('click', divineMaiHua);
    document.getElementById('simple-mode-toggle')?.addEventListener('change', toggleSimpleMode);
}

// ========== NAVIGATION =========-

function goTo(sectionId, updateHash = true) {
    console.log("Navigating to:", sectionId);
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const targetSection = document.getElementById(`section-${sectionId}`);
    if (targetSection) targetSection.classList.add('active');

    const activeBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (updateHash) {
        window.location.hash = sectionId;
    }

    // Auto-select first lesson if entering learn section
    if (sectionId === 'learn') {
        const lastLesson = localStorage.getItem('last_lesson') || 'basic_intro';
        showLesson(lastLesson);
    }

    window.scrollTo(0, 0);
    currentSection = sectionId;
}

// ========== HEXAGRAMS RENDER (LAZY RENDERING) ==========
let hexObserver;

function renderHexagramsGrid() {
    const grid = document.getElementById('hexagrams-grid');
    if (!grid) return;

    grid.innerHTML = ''; // Clear for fresh render

    // Setup Observer
    if (!hexObserver) {
        hexObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const hexId = card.dataset.id;
                    const hex = HEXAGRAMS.find(h => h.id == hexId);
                    if (hex && !card.dataset.rendered) {
                        card.innerHTML = `
                            <span class="hex-card-num">#${hex.id}</span>
                            <div class="hex-card-visual">${renderHexLinesSVG(hex.symbol)}</div>
                            <div class="hex-card-name">${hex.name}</div>
                            <div class="hex-card-sub">${hex.pinyin}</div>
                        `;
                        card.dataset.rendered = "true";
                        hexObserver.unobserve(card);
                    }
                }
            });
        }, { threshold: 0.1, rootMargin: '100px' });
    }

    HEXAGRAMS.forEach(hex => {
        const cardStub = document.createElement('div');
        cardStub.className = 'hex-card';
        cardStub.dataset.id = hex.id;
        cardStub.dataset.element = hex.nap_giap ? hex.nap_giap.hanh : 'None';
        cardStub.innerHTML = `<div class="card-skeleton" style="height: 151px;"></div>`;
        grid.appendChild(cardStub);
        hexObserver.observe(cardStub);
    });
}

function filterHexagrams(query) {
    const q = query.toLowerCase();
    const filtered = HEXAGRAMS.filter(h =>
        h.name.toLowerCase().includes(q) ||
        h.id.toString().includes(q) ||
        h.pinyin.toLowerCase().includes(q)
    );
    const grid = document.getElementById('hexagrams-grid');
    grid.innerHTML = filtered.map(hex => `
        <div class="hex-card" onclick="openHexModal(${hex.id})">
            <span class="hex-card-num">#${hex.id}</span>
            <span class="hex-card-symbol">${hex.symbol}</span>
            <div class="hex-card-name">${hex.name}</div>
            <div class="hex-card-sub">${hex.pinyin}</div>
        </div>
    `).join('');
}

function filterByElement(btn, symbol) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (symbol === 'all') {
        renderHexagramsGrid();
        return;
    }

    const filtered = HEXAGRAMS.filter(h => h.upper === symbol || h.lower === symbol);
    const grid = document.getElementById('hexagrams-grid');
    grid.innerHTML = filtered.map(hex => `
        <div class="hex-card" onclick="openHexModal(${hex.id})">
            <span class="hex-card-num">#${hex.id}</span>
            <span class="hex-card-symbol">${hex.symbol}</span>
            <div class="hex-card-name">${hex.name}</div>
            <div class="hex-card-sub">${hex.pinyin}</div>
        </div>
    `).join('');
}

// ========== MODAL ==========
function openHexModal(id) {
    const hex = HEXAGRAMS.find(h => h.id === id);
    if (!hex) return;

    document.getElementById('modal-symbol').textContent = hex.symbol;
    document.getElementById('modal-name').textContent = hex.name;
    document.getElementById('modal-pinyin').textContent = `${hex.pinyin} — Ngoại ${TRIGRAMS[hex.upper].name} / Nội ${TRIGRAMS[hex.lower].name}`;

    // Overview Tab
    let overviewHtml = `
        <div class="hex-summary-box">
            <h4 style="color: var(--gold); margin-bottom: 1rem; font-family: var(--font-title); font-size: 1.5rem;">Ý Nghĩa Tổng Quan</h4>
            <p>${applyGlossaryTooltips(hex.summary)}</p>
        </div>
        <div class="hex-extra-details advanced-only" style="margin-top: 1.5rem;">
            ${hex.thoan_tu ? `
            <div class="info-section">
                <h3>Thoán Từ (Lời Quẻ)</h3>
                <p class="vietnamese-text">"${applyGlossaryTooltips(hex.thoan_tu)}"</p>
            </div>` : ''}
            ${hex.tuong_truyen ? `
            <div class="info-section">
                <h3>Tượng Truyện (Hình Tượng)</h3>
                <p class="vietnamese-text">"${applyGlossaryTooltips(hex.tuong_truyen)}"</p>
            </div>` : ''}
        </div>
    `;
    document.getElementById('modal-body').innerHTML = overviewHtml;

    // Hao Tu Tab
    const haoList = document.getElementById('modal-hao-tu-list');
    if (haoList && hex.hao_tu) {
        haoList.innerHTML = hex.hao_tu.map((txt, i) => `
            <div class="hao-item">
                <div class="hao-title">Hào ${i + 1}</div>
                <div class="hao-desc">${applyGlossaryTooltips(txt)}</div>
            </div>
        `).reverse().join('');
    }

    // Nap Giap Tab
    const napGiapInfo = document.getElementById('modal-nap-giap-info');
    if (napGiapInfo && hex.nap_giap) {
        napGiapInfo.innerHTML = `
            <div class="info-section">
                <h3>Nạp Giáp & Thế Ứng</h3>
                <p>Quẻ thuộc cung <b>${hex.nap_giap.cung}</b>, hành <b>${hex.nap_giap.hanh}</b>.</p>
                <p>Thế hào: <b>${hex.nap_giap.the}</b> | Ứng hào: <b>${hex.nap_giap.ung}</b></p>
                <table class="nap-giap-table">
                    <thead>
                        <tr><th>Hào</th><th>Chi & Ngũ Hành</th><th>Lục Thân</th></tr>
                    </thead>
                    <tbody>
                        ${hex.nap_giap.hao.slice().reverse().map((h, i) => `
                            <tr>
                                <td>${6 - i}</td>
                                <td>${h.chi} (${h.hanh})</td>
                                <td>${h.luc_than}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Reset tabs
    document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
    const overviewBtn = document.querySelector('.modal-tab-btn[onclick*="overview"]');
    if (overviewBtn) overviewBtn.classList.add('active');
    document.querySelectorAll('.modal-tab-pane').forEach(p => p.classList.remove('active'));
    document.getElementById('pane-overview').classList.add('active');

    document.getElementById('hex-modal').classList.add('open');
}

function renderNapGiapVisual(hex) {
    if (!hex.nap_giap) return '';
    const ng = hex.nap_giap;

    return `
        <div class="nap-giap-visual">
            <div class="ng-header">
                <div class="ng-header-item">Cung: <b>${ng.cung}</b></div>
                <div class="ng-header-item">Hành: <b>${ng.hanh}</b></div>
                <div class="ng-header-item">Thế: <b>${ng.the}</b> | Ứng: <b>${ng.ung}</b></div>
            </div>
            <div class="ng-stack">
                ${ng.hao.slice().reverse().map((h, i) => {
        const haoIdx = 6 - i;
        const isThe = ng.the === haoIdx;
        const isUng = ng.ung === haoIdx;
        return `
                    <div class="ng-row ${isThe ? 'is-the' : ''} ${isUng ? 'is-ung' : ''}">
                        <div class="ng-num">Hào ${haoIdx}</div>
                        <div class="ng-main">
                            <span class="ng-chi">${h.chi}</span>
                            <span class="ng-hanh">(${h.hanh})</span>
                        </div>
                        <div class="ng-luc-than">${h.luc_than}</div>
                        <div class="ng-marker">${isThe ? '世' : (isUng ? '应' : '')}</div>
                    </div>
                `}).join('')}
            </div>
        </div>
    `;
}

function switchModalTab(event, tabName) {
    document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
    event.currentTarget.classList.add('active');

    document.querySelectorAll('.modal-tab-pane').forEach(p => p.classList.remove('active'));
    document.getElementById(`pane-${tabName}`).classList.add('active');
}

function closeModal() {
    document.getElementById('hex-modal').classList.remove('open');
}

// ========== DIVINATION ==========
// ========== NEW DIVINATION (PHASE 2) ==========
function initDivination() {
    const container = document.getElementById('lines-stack-container');
    if (!container) return;
    container.innerHTML = '';
    // Render 6 empty slots
    for (let i = 0; i < 6; i++) {
        const slot = document.createElement('div');
        slot.className = 'line-slot';
        slot.id = `line-slot-${i}`;
        slot.innerHTML = `<span class="line-label-mini">Hào ${i + 1}</span>`;
        container.appendChild(slot);
    }
    updateLinesStack();
}

function renderTopicSelector() {
    const grid = document.getElementById('topic-grid');
    if (!grid) return;

    grid.innerHTML = Object.entries(TOPIC_MAP).map(([key, topic]) => `
        <div class="topic-card ${selectedTopic === key ? 'active' : ''}" onclick="selectTopic('${key}')" data-topic="${key}">
            <div class="topic-icon">${topic.icon}</div>
            <div class="topic-label">${topic.label}</div>
        </div>
    `).join('');

    updateSelectedTopicInfo();
}

function selectTopic(key) {
    selectedTopic = key;
    document.querySelectorAll('.topic-card').forEach(card => {
        card.classList.toggle('active', card.dataset.topic === key);
    });
    updateSelectedTopicInfo();
}

function updateSelectedTopicInfo() {
    const info = document.getElementById('selected-topic-info');
    const dungThanLabel = document.getElementById('topic-dungthan-label');
    const descLabel = document.getElementById('topic-desc-label');

    if (!info || !TOPIC_MAP[selectedTopic]) return;

    info.style.display = 'block';
    dungThanLabel.textContent = TOPIC_MAP[selectedTopic].dung_than;
    descLabel.textContent = TOPIC_MAP[selectedTopic].desc;
}

function tossCoins() {
    if (isTossing || currentHao >= 6) return;
    isTossing = true;

    const coins = document.querySelectorAll('.coin');
    coins.forEach(c => c.classList.add('flipping'));

    setTimeout(() => {
        let sides = [];
        for (let i = 0; i < 3; i++) {
            const side = Math.random() > 0.5 ? 1 : 0; // 1: Head (Ngửa), 0: Tail (Sấp)
            sides.push(side);
        }

        coins.forEach((c, idx) => {
            c.classList.remove('flipping');
            c.className = 'coin ' + (sides[idx] === 1 ? 'side-head' : 'side-tail');
            const span = c.querySelector('span');
            if (span) span.textContent = sides[idx] === 1 ? '乾' : '坤';
        });

        const sum = sides.reduce((a, b) => a + b, 0);
        const mapValueToInternal = [3, 0, 1, 2]; // 0:3 Sấp->6, 1:2 Sấp 1 Ngửa->7, 2:1 Sấp 2 Ngửa->8, 3:3 Ngửa->9

        selectedLines[currentHao] = mapValueToInternal[sum];
        updateLinesStack();

        currentHao++;
        if (currentHao < 6) {
            const numEl = document.getElementById('current-hao-num');
            if (numEl) numEl.textContent = currentHao + 1;
        } else {
            finalizeThrow();
        }
        isTossing = false;
    }, 600);
}

function quickRandom() {
    resetThrow();
    selectedLines = selectedLines.map(() => Math.floor(Math.random() * 4));
    currentHao = 6;
    updateLinesStack();
    finalizeThrow();
}

function switchDivinationMethod(method) {
    divinationMethod = method;
    document.querySelectorAll('.method-btn').forEach(btn => {
        btn.classList.toggle('active', btn.id === `method-${method}`);
    });

    document.querySelectorAll('.divination-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `panel-${method}`);
    });

    if (method === 'luchao') {
        resetThrow();
    }
}

function divineMaiHua() {
    const yearNum = parseInt(document.getElementById('mai-year').value);
    const monthNum = parseInt(document.getElementById('mai-month').value);
    const dayNum = parseInt(document.getElementById('mai-day').value);
    const hourIdx = parseInt(document.getElementById('mai-hour').value);

    const result = MaiHua.divine(yearNum, monthNum, dayNum, hourIdx);

    // Set selected lines based on the hexagram and moving line
    selectedLines = result.lines;
    currentHao = 6;

    updateLinesStack();
    finalizeThrow();
}

function toggleSimpleMode() {
    isSimpleMode = document.getElementById('simple-mode-toggle').checked;
    // Re-render if possible or just affect future interpretations
}

function finalizeThrow() {
    const btnToss = document.getElementById('btn-toss');
    if (btnToss) btnToss.style.display = 'none';

    const preview = document.getElementById('div-results-preview');
    if (preview) {
        preview.style.display = 'block';
        setTimeout(() => {
            preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
    updateHexResults();
}

function updateLinesStack() {
    selectedLines.forEach((type, idx) => {
        const slot = document.getElementById(`line-slot-${idx}`);
        if (type !== null) {
            slot.classList.add('active');
            const lineHtml = renderHexLinesSVG_Single(type);
            slot.innerHTML = `<span class="line-label-mini">Hào ${idx + 1}</span>${lineHtml}`;
        }
    });
}

function renderHexLinesSVG_Single(type) {
    const isYang = (type === 0 || type === 2);
    const isMoving = (type === 2 || type === 3);
    const className = isYang ? 'line-yang' : 'line-yin';
    const movingClass = isMoving ? 'line-moving' : '';
    return `<div class="hex-line-svg ${className} ${movingClass}"></div>`;
}

function resetThrow() {
    const btnToss = document.getElementById('btn-toss');
    if (btnToss) btnToss.style.display = 'inline-block';

    if (divinationMethod === 'luchao') {
        selectedLines = [null, null, null, null, null, null];
        currentHao = 0;
    }

    const preview = document.getElementById('div-results-preview');
    if (preview) preview.style.display = 'none';

    selectedTopic = 'khac'; // Reset topic
    renderTopicSelector();

    const interpretationArea = document.getElementById('interpretation-area');
    if (interpretationArea) interpretationArea.style.display = 'none';

    for (let i = 0; i < 6; i++) {
        const slot = document.getElementById(`line-slot-${i}`);
        if (slot) {
            slot.classList.remove('active');
            slot.innerHTML = `<span class="line-label-mini">Hào ${i + 1}</span>`;
        }
    }

    document.querySelectorAll('.coin').forEach(c => {
        c.className = 'coin';
        const span = c.querySelector('span');
        if (span) span.textContent = '';
    });
}
function updateHexResults() {
    // Calculate Primary Trigrams
    const pUpper = getTrigramSymbol(selectedLines.slice(3, 6), false);
    const pLower = getTrigramSymbol(selectedLines.slice(0, 3), false);
    const pHex = HEXAGRAMS.find(h => h.upper === pUpper && h.lower === pLower);

    if (pHex) {
        document.getElementById('primary-visual-preview').innerHTML = renderHexLinesSVG(pHex.symbol);
        document.getElementById('primary-name-preview').textContent = pHex.name;
    }

    // Calculate Change Trigrams (Moving lines included)
    const cUpper = getTrigramSymbol(selectedLines.slice(3, 6), true);
    const cLower = getTrigramSymbol(selectedLines.slice(0, 3), true);
    const cHex = HEXAGRAMS.find(h => h.upper === cUpper && h.lower === cLower);

    if (cHex) {
        document.getElementById('change-visual-preview').innerHTML = renderHexLinesSVG(cHex.symbol, true);
        document.getElementById('change-name-preview').textContent = cHex.name;
    }

    saveReadingHistory(pHex, cHex);
}

// ========== HISTORY & SHARING ==========
function saveReadingHistory(primary, change) {
    if (!primary) return;

    const record = {
        id: Date.now(),
        date: new Date().toLocaleString('vi-VN'),
        primary: { name: primary.name, symbol: primary.symbol },
        change: change ? { name: change.name, symbol: change.symbol } : null,
        topic: selectedTopic,
        question: document.getElementById('div-question').value || "Không có câu hỏi"
    };

    let history = JSON.parse(localStorage.getItem('reading_history') || '[]');
    history.unshift(record); // Add to start
    history = history.slice(0, 20); // Keep last 20
    localStorage.setItem('reading_history', JSON.stringify(history));

    renderHistoryList();
}

function loadReadingHistory() {
    renderHistoryList();
}

function renderHistoryList() {
    const listEl = document.getElementById('reading-history-list');
    if (!listEl) return;

    const history = JSON.parse(localStorage.getItem('reading_history') || '[]');
    if (history.length === 0) {
        listEl.innerHTML = '<p class="empty-msg" style="text-align: center; opacity: 0.5; padding: 2rem;">Chưa có dữ liệu lịch sử.</p>';
        return;
    }

    listEl.innerHTML = history.map(item => `
        <div class="history-item" onclick="viewHistoryItem(${item.id})">
            <div class="history-info">
                <h4>${item.primary.name} ${item.change ? '→ ' + item.change.name : ''}</h4>
                <p>
                    <span class="history-topic">[${TOPIC_MAP[item.topic]?.label || 'Khác'}]</span> 
                    ${item.date} — "${item.question.substring(0, 30)}${item.question.length > 30 ? '...' : ''}"
                </p>
            </div>
            <div class="history-visual">
                ${item.primary.symbol} ${item.change ? '→ ' + item.change.symbol : ''}
            </div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử gieo quẻ?")) {
        localStorage.removeItem('reading_history');
        renderHistoryList();
    }
}

function shareResult() {
    const question = document.getElementById('div-question').value;
    const body = document.getElementById('interp-body').innerText;

    if (navigator.share) {
        navigator.share({
            title: 'Kết quả gieo quẻ Kinh Dịch',
            text: `Câu hỏi: ${question}\n\nLuận giải: ${body.substring(0, 200)}...`,
            url: window.location.href
        }).catch(console.error);
    } else {
        copyToClipboard(body);
        alert("Đã sao chép kết quả vào bộ nhớ tạm!");
    }
}

function copyToClipboard(text) {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
}

function viewHistoryItem(id) {
    const history = JSON.parse(localStorage.getItem('reading_history') || '[]');
    const record = history.find(h => h.id === id);
    if (record) {
        // Find the primary hexagram by name or ID to open its modal
        const hex = HEXAGRAMS.find(h => h.name === record.primary.name);
        if (hex) openHexModal(hex.id);
    }
}

function getTrigramSymbol(lines, isChange) {
    const binary = lines.map(type => {
        if (!isChange) return (type === 0 || type === 2) ? 1 : 0;
        return (type === 0 || type === 3) ? 1 : 0;
    }).reverse();

    const map = {
        '111': '☰', '000': '☷', '100': '☳', '010': '☵',
        '001': '☶', '101': '☲', '011': '☴', '110': '☱'
    };
    return map[binary.join('')];
}

async function interpretHexagram() {
    const body = document.getElementById('interp-body');
    const question = document.getElementById('div-question').value;
    const dateStr = document.getElementById('div-date').value;
    const timeStr = document.getElementById('div-time').value;

    if (!question) {
        alert("Vui lòng nhập câu hỏi để có kết quả tốt nhất.");
    }

    document.getElementById('interpretation-area').style.display = 'block';

    const mapToStandard = [7, 8, 9, 6];
    const standardLines = selectedLines.map(v => mapToStandard[v]);

    const offlineResult = Interpreter.interpret(standardLines, question, selectedTopic, dateStr, timeStr, isSimpleMode);
    body.innerHTML = offlineResult;

    setTimeout(() => {
        document.getElementById('interpretation-area').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// ========== GLOSSARY TOOLTIPS (MEMOIZED) ==========
const tooltipCache = new Map();

function applyGlossaryTooltips(htmlStr) {
    if (!htmlStr) return '';
    if (tooltipCache.has(htmlStr)) return tooltipCache.get(htmlStr);

    let processedHtml = htmlStr;
    const terms = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);

    terms.forEach(term => {
        const regex = new RegExp(`(?<!<[^>]*)(${term})(?![^<]*>)`, 'gi');
        processedHtml = processedHtml.replace(regex, (match) => {
            const info = GLOSSARY[term];
            return `<span class="glossary-term" data-tooltip="${info.short}&#10;${info.desc}&#10;[${info.source}]">${match}</span>`;
        });
    });

    tooltipCache.set(htmlStr, processedHtml);
    return processedHtml;
}

// ========== LEARNING ==========
function showLesson(id) {
    const lesson = LESSONS[id];
    if (!lesson) return;

    localStorage.setItem('last_lesson', id);

    // Update Sidebar
    document.querySelectorAll('.path-item').forEach(i => {
        i.classList.remove('active');
        if (i.dataset.lesson === id) {
            i.classList.add('active');
        }
    });

    const content = document.getElementById('lesson-content');
    if (content) {
        const enrichedContent = applyGlossaryTooltips(lesson.content);

        // Find Prev/Next IDs
        const lessonIds = Object.keys(LESSONS);
        const currentIndex = lessonIds.indexOf(id);
        const prevId = currentIndex > 0 ? lessonIds[currentIndex - 1] : null;
        const nextId = currentIndex < lessonIds.length - 1 ? lessonIds[currentIndex + 1] : null;

        const isComplete = isLessonComplete(id);

        content.innerHTML = `
            <div class="lesson-view" style="animation: fadeIn 0.5s ease;">
                <div class="lesson-header">
                    <h2 class="lesson-title">${lesson.title}</h2>
                    <div class="lesson-subtitle">${lesson.subtitle}</div>
                </div>
                
                <div class="lesson-body text-rich">
                    ${enrichedContent}
                </div>

                <div class="lesson-footer">
                    <button class="btn-check ${isComplete ? 'complete' : ''}" onclick="toggleLessonComplete('${id}')">
                        ${isComplete ? '✓ Đã Hoàn Thành' : '○ Đánh dấu Hoàn Thành'}
                    </button>
                    
                    <div class="lesson-nav-buttons">
                        ${prevId ? `<button class="btn-nav-lesson" onclick="showLesson('${prevId}')">← Bài trước</button>` : '<span></span>'}
                        ${nextId ? `<button class="btn-nav-lesson highlight" onclick="showLesson('${nextId}')">Bài tiếp theo →</button>` : '<span></span>'}
                    </div>
                </div>
            </div>
        `;
        renderLessonProgress();
    }
}

function isLessonComplete(id) {
    const progress = JSON.parse(localStorage.getItem('lesson_progress') || '[]');
    return progress.includes(id);
}

function toggleLessonComplete(id) {
    let progress = JSON.parse(localStorage.getItem('lesson_progress') || '[]');
    if (progress.includes(id)) {
        progress = progress.filter(i => i !== id);
    } else {
        progress.push(id);
    }
    localStorage.setItem('lesson_progress', JSON.stringify(progress));
    showLesson(id); // Re-render to update button state
}

function renderLessonProgress() {
    const progress = JSON.parse(localStorage.getItem('lesson_progress') || '[]');
    document.querySelectorAll('.path-item').forEach(item => {
        const lessonId = item.dataset.lesson;
        if (progress.includes(lessonId)) {
            item.classList.add('completed');
            if (!item.querySelector('.check-mark')) {
                const check = document.createElement('span');
                check.className = 'check-mark';
                check.innerHTML = '✓';
                item.appendChild(check);
            }
        } else {
            item.classList.remove('completed');
            const check = item.querySelector('.check-mark');
            if (check) check.remove();
        }
    });
}

// ========== CHAT FORMATTING ==========
function formatMarkdown(text) {
    if (!text) return '';
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>')
        .replace(/^### (.*$)/gim, '<h3 style="color: var(--gold); margin-top: 1rem;">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 style="color: var(--gold); margin-top: 1.5rem;">$2</h2>')
        .replace(/^- (.*$)/gim, '<li style="margin-left: 1.5rem;">$1</li>');
}

// ========== CHAT ==========
async function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg || isChatting) return;

    addMessage('user', msg);
    input.value = '';

    isChatting = true;
    const response = await callAgentAPI(msg);
    addMessage('agent', response);
    isChatting = false;
}

function addMessage(role, text) {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    let formattedText = role === 'agent' ? formatMarkdown(text) : text;
    const displayText = role === 'agent' ? applyGlossaryTooltips(formattedText) : formattedText;

    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.innerHTML = `
        <div class="chat-bubble" style="${role === 'user' ? 'background: var(--gold); color: #000;' : ''}">${displayText}</div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function sendQuick(text) {
    const input = document.getElementById('chat-input');
    if (input) {
        input.value = text;
        sendChatMessage();
    }
}

// ========== API CALL ==========
async function callAgentAPI(text) {
    try {
        const response = await fetch('/api/command', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ command: text, target_agent: 'iching' })
        });
        const data = await response.json();
        return data.status === 'success' ? data.response : "Lỗi: " + data.response;
    } catch (e) {
        return "Lỗi kết nối server AI.";
    }
}

// ========== PHASE 1: ONBOARDING & BEGINNER MODE ==========
function initOnboarding() {
    const onboardingModal = document.getElementById('onboarding-modal');
    if (!onboardingModal) return;

    const hasSeenOnboarding = localStorage.getItem('onboarding_seen');
    if (!hasSeenOnboarding) {
        onboardingModal.classList.add('open');
    }
}

function nextOnboardingStep(step) {
    document.querySelectorAll('.onboarding-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));

    const targetStep = document.querySelector(`.onboarding-step[data-step="${step}"]`);
    if (targetStep) targetStep.classList.add('active');

    const targetDot = document.querySelectorAll('.dot')[step - 1];
    if (targetDot) targetDot.classList.add('active');
}

function closeOnboarding() {
    const onboardingModal = document.getElementById('onboarding-modal');
    if (onboardingModal) onboardingModal.classList.remove('open');
    localStorage.setItem('onboarding_seen', 'true');
}

function initBeginnerMode() {
    const savedMode = localStorage.getItem('beginner_mode');
    isBeginnerMode = savedMode === null ? true : savedMode === 'true';

    const toggle = document.getElementById('beginner-mode-toggle');
    if (toggle) {
        toggle.checked = isBeginnerMode;
        toggle.addEventListener('change', (e) => {
            isBeginnerMode = e.target.checked;
            localStorage.setItem('beginner_mode', isBeginnerMode);
            applyBeginnerMode();
        });
    }
    applyBeginnerMode();
}

function applyBeginnerMode() {
    const modeLabel = document.getElementById('mode-label');
    if (isBeginnerMode) {
        document.body.classList.add('beginner-mode');
        if (modeLabel) modeLabel.textContent = 'Sơ Cấp';
    } else {
        document.body.classList.remove('beginner-mode');
        if (modeLabel) modeLabel.textContent = 'Nâng Cao';
    }
}

// Micro Explanations
const EXPLANATIONS = {
    'divination': 'Gieo quẻ là phương pháp đặt câu hỏi và nhận thông điệp từ Kinh Dịch qua 6 hào (vạch).',
    'luc_hao': 'Lục Hào là phương pháp gán Can Chi và Ngũ Hành vào 6 vạch của quẻ để dự đoán chi tiết.',
    'nap_giap': 'Nạp Giáp là kỹ thuật gắn các yếu tố thời gian và sinh khắc vào quẻ.'
};

function showMicroExplanation(id) {
    const text = EXPLANATIONS[id] || 'Đang cập nhật nội dung...';
    const toolTip = document.getElementById('micro-tooltip');
    const toolTipText = document.getElementById('micro-text');
    if (toolTip && toolTipText) {
        toolTipText.textContent = text;
        toolTip.classList.add('open');
    }
}

function closeMicroExplanation() {
    const toolTip = document.getElementById('micro-tooltip');
    if (toolTip) toolTip.classList.remove('open');
}
