// 應用程式狀態
let currentTreeIndex = 0;
let currentQuestionIndex = 0;
let userAnswers = new Array(quizQuestions.length).fill(null);
let activeModalSeason = 'autumn';
const campusMapInstances = {};

// 初始化頁面
window.onload = function() {
    renderHomeTrees();
};

function renderTreeMap(containerId, selectedIndex = null, isOverview = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!window.L) {
        container.innerHTML = `
            <div class="p-4 text-sm text-stone-600">
                地圖載入失敗，請確認網路連線後重新整理。
                <a class="text-amber-700 underline" href="https://www.openstreetmap.org/#map=17/25.1749822/121.4503498" target="_blank" rel="noopener noreferrer">在 OpenStreetMap 開啟</a>
            </div>
        `;
        return;
    }

    let instance = campusMapInstances[containerId];
    if (!instance) {
        container.innerHTML = '';
        const map = L.map(container, { scrollWheelZoom: true, touchZoom: true }).setView([25.1749822, 121.4503498], 17);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap 貢獻者</a>'
        }).addTo(map);
        instance = {
            map,
            markers: L.layerGroup().addTo(map)
        };
        campusMapInstances[containerId] = instance;
    }

    instance.markers.clearLayers();
    treesData.forEach((tree, index) => {
        if (!tree.mapLocation) return;
        const icon = L.divIcon({
            className: 'tree-map-marker',
            html: `<span class="tree-map-marker-pin" style="background-color:${tree.mapLocation.color}">${tree.mapLocation.icon}</span>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });
        const marker = L.marker([tree.mapLocation.lat, tree.mapLocation.lon], {
            icon,
            title: tree.name
        }).addTo(instance.markers);
        marker.bindTooltip(tree.name, {
            permanent: isOverview || index === selectedIndex,
            direction: 'top',
            offset: [0, -14],
            className: 'tree-map-label'
        });
        marker.on('click', () => {
            if (isOverview || index !== selectedIndex) {
                selectTreeAndOpen(index);
            }
        });
    });

    const selectedLocation = selectedIndex === null ? null : treesData[selectedIndex].mapLocation;
    const focus = selectedLocation
        ? [selectedLocation.lat, selectedLocation.lon]
        : [25.1749822, 121.4503498];
    instance.map.setView(focus, isOverview ? 17 : 18);
    window.setTimeout(() => instance.map.invalidateSize(), 0);
}

// 視圖切換控制
function navigateTo(viewName) {
    const welcomeEl = document.getElementById('view-welcome');
    const mainShellEl = document.getElementById('main-shell');
    document.body.classList.toggle('detail-view-active', viewName === 'detail');
    document.body.classList.toggle('campus-map-active', viewName === 'campus-all');

    // 隱藏所有主要視圖區塊
    ['view-home', 'view-detail', 'view-quiz', 'view-result', 'view-campus-all', 'view-observations'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    // 處理歡迎頁與主殼層的顯示切換
    if (viewName === 'welcome') {
        welcomeEl.classList.remove('hidden');
        mainShellEl.classList.add('hidden');
        return;
    } else {
        welcomeEl.classList.add('hidden');
        mainShellEl.classList.remove('hidden');
    }

    // 重置手機底部導覽列樣式
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-autumn-maple');
        btn.classList.add('text-stone-400');
    });

    // 重置桌機頂部導覽列樣式
    document.querySelectorAll('.top-nav-btn').forEach(btn => {
        btn.classList.remove('text-autumn-maple', 'bg-amber-100/70');
        btn.classList.add('text-stone-600');
    });

    // 顯示目標視圖並更新導覽列狀態
    if (viewName === 'home') {
        document.getElementById('view-home').classList.remove('hidden');
        document.getElementById('nav-home').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-home').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-home').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '淡江大學樹木探險';
    } else if (viewName === 'detail') {
        renderDetailView(currentTreeIndex);
        document.getElementById('view-detail').classList.remove('hidden');
        renderTreeMap('campus-map-box', currentTreeIndex);
        document.getElementById('nav-guide').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-guide').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-guide').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '秋冬物候觀察圖鑑';
    } else if (viewName === 'quiz') {
        document.getElementById('view-quiz').classList.remove('hidden');
        document.getElementById('nav-quiz').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-quiz').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-quiz').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '秋冬生態挑戰';
    } else if (viewName === 'result') {
        document.getElementById('view-result').classList.remove('hidden');
        document.getElementById('nav-quiz').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-quiz').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-quiz').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '測驗成績單';
    } else if (viewName === 'observations') {
        document.getElementById('view-observations').classList.remove('hidden');
        document.getElementById('nav-observations').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-observations').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-observations').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '我的植物觀察紀錄';
        if (typeof renderObservations === 'function') renderObservations();
    } else if (viewName === 'campus-all') {
        document.getElementById('view-campus-all').classList.remove('hidden');
        renderTreeMap('campus-full-map', null, true);
        document.getElementById('nav-map').classList.replace('text-stone-400', 'text-autumn-maple');
        document.getElementById('top-nav-map').classList.add('text-autumn-maple', 'bg-amber-100/70');
        document.getElementById('top-nav-map').classList.remove('text-stone-600');
        document.getElementById('header-title').textContent = '校園植物地圖';
    }
}

// ==================== 首頁植物照片網格 ====================
function renderTreeVisual(photo, alt, svgFallback, imageClass = '') {
    if (!photo) return svgFallback;
    return `<img src="${photo}" alt="${alt}" class="w-full h-full object-cover ${imageClass}" loading="lazy" decoding="async">`;
}

function renderHomeTrees() {
    const gridContainer = document.getElementById('tree-grid');
    gridContainer.innerHTML = '';
    treesData.forEach((tree, index) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'group min-w-0 overflow-hidden rounded-2xl bg-white text-left border border-amber-900/10 shadow-sm hover:shadow-md hover:border-amber-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition';
        card.onclick = () => selectTreeAndOpen(index);
        card.innerHTML = `
                <div class="aspect-[4/3] bg-amber-50 overflow-hidden relative">
                    ${renderTreeVisual(tree.image, tree.name, tree.svgMain)}
                </div>
                <div class="p-3">
                    <span class="text-[10px] font-medium text-amber-800">${tree.category}</span>
                    <h3 class="mt-1 text-sm sm:text-base font-bold text-amber-950 line-clamp-1">${tree.name}</h3>
                    <p class="mt-1 text-[11px] sm:text-xs text-stone-500 line-clamp-2 leading-relaxed">${tree.summary}</p>
                </div>
        `;
        gridContainer.appendChild(card);
    });
}

function selectTreeAndOpen(index) {
    const mapModal = document.getElementById('detail-map-modal');
    if (mapModal && !mapModal.classList.contains('hidden')) closeDetailMapModal();
    currentTreeIndex = index;
    navigateTo('detail');
}

// ==================== 樹木詳情頁渲染 ====================
function renderDetailView(index) {
    const tree = treesData[index];
    document.getElementById('detail-name').textContent = tree.name;
    document.getElementById('detail-scientific').textContent = tree.scientific;
    document.getElementById('detail-category').textContent = tree.category;
    document.getElementById('detail-gmap-link').href = tree.gmapUrl;

    // 渲染秋冬雙季卡片內容
    document.getElementById('detail-autumn-visual').innerHTML = renderTreeVisual(
        tree.autumn.image,
        `${tree.name}秋季照片`,
        tree.svgAutumn
    );
    document.getElementById('detail-autumn-short').textContent = tree.autumn.short;

    document.getElementById('detail-winter-visual').innerHTML = renderTreeVisual(
        tree.winter.image,
        `${tree.name}冬季照片`,
        tree.svgWinter
    );
    document.getElementById('detail-winter-short').textContent = tree.winter.short;
}

// 開啟秋冬差異說明字卡 Modal
function openSeasonModal(season) {
    const tree = treesData[currentTreeIndex];
    const data = season === 'autumn' ? tree.autumn : tree.winter;
    const badge = document.getElementById('modal-season-badge');

    if (season === 'autumn') {
        badge.textContent = '🍂 秋季變化特徵';
        badge.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-600 text-white';
    } else {
        badge.textContent = '❄️ 冬季變化特徵';
        badge.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-700 text-white';
    }

    document.getElementById('modal-tree-title').textContent = `${tree.name} — ${data.short}`;
    document.getElementById('modal-leaf-color').textContent = data.leafColor;
    document.getElementById('modal-phenology').textContent = data.phenology;
    document.getElementById('modal-description').textContent = data.desc;

    document.getElementById('season-modal').classList.remove('hidden');
    document.body.classList.add('modal-open');
}

function closeSeasonModal() {
    document.getElementById('season-modal').classList.add('hidden');
    document.body.classList.remove('modal-open');
}

function openDetailMapModal() {
    const modal = document.getElementById('detail-map-modal');
    document.getElementById('detail-map-modal-title').textContent = `${treesData[currentTreeIndex].name} — 校園位置`;
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    renderTreeMap('detail-map-fullscreen', currentTreeIndex);
}

function closeDetailMapModal() {
    document.getElementById('detail-map-modal').classList.add('hidden');
    document.body.classList.remove('modal-open');
}

function openAboutModal() {
    document.getElementById('about-modal').classList.remove('hidden');
    document.body.classList.add('modal-open');
}

function closeAboutModal() {
    document.getElementById('about-modal').classList.add('hidden');
    document.body.classList.remove('modal-open');
}

document.addEventListener('keydown', event => {
    const mapModal = document.getElementById('detail-map-modal');
    const aboutModal = document.getElementById('about-modal');
    if (event.key !== 'Escape') return;
    if (mapModal && !mapModal.classList.contains('hidden')) {
        closeDetailMapModal();
    } else if (aboutModal && !aboutModal.classList.contains('hidden')) {
        closeAboutModal();
    }
});

// ==================== 測驗邏輯 ====================
function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    navigateTo('quiz');
    renderQuestion();
}

function renderQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    const tree = treesData[q.treeIndex];
    const selectedAns = userAnswers[currentQuestionIndex];

    document.getElementById('quiz-progress').textContent = `${currentQuestionIndex + 1} / ${quizQuestions.length}`;
    const quizImageClass = tree.id === 'rose' ? 'quiz-rose-focus' : '';
    document.getElementById('quiz-image-box').innerHTML = renderTreeVisual(tree.image, tree.name, '', quizImageClass);
    document.getElementById('quiz-question').textContent = q.question;

    const optionsBox = document.getElementById('quiz-options');
    optionsBox.innerHTML = '';

    q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        let btnStyle = 'bg-white border-amber-900/15 text-stone-700 hover:bg-amber-50';
        let iconHtml = `<span class="w-6 h-6 rounded-full bg-stone-100 text-stone-500 text-xs flex items-center justify-center font-bold mr-2.5 shrink-0">${['A','B','C','D'][idx]}</span>`;

        // 若該題已作答，顯示對錯顏色標示
        if (selectedAns !== null) {
            if (idx === q.correct) {
                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                iconHtml = `<i class="fa-solid fa-circle-check text-emerald-600 text-lg mr-2.5 shrink-0"></i>`;
            } else if (idx === selectedAns) {
                btnStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                iconHtml = `<i class="fa-solid fa-circle-xmark text-rose-600 text-lg mr-2.5 shrink-0"></i>`;
            } else {
                btnStyle = 'bg-stone-50 border-stone-200 text-stone-400 opacity-70';
            }
        }

        btn.className = `w-full p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm flex items-center transition-all ${btnStyle}`;
        btn.innerHTML = `${iconHtml}<span>${optText}</span>`;
        btn.onclick = () => selectAnswer(idx);
        optionsBox.appendChild(btn);
    });

    // 解析區塊控制：無論正確或錯誤皆出現正確解析
    const expBox = document.getElementById('quiz-explanation-box');
    const badge = document.getElementById('quiz-feedback-badge');
    const expText = document.getElementById('quiz-explanation-text');

    if (selectedAns !== null) {
        expBox.classList.remove('hidden');
        if (selectedAns === q.correct) {
            expBox.className = 'p-4 rounded-2xl border bg-emerald-50/90 border-emerald-200 space-y-1.5';
            badge.innerHTML = '<i class="fa-solid fa-sparkles text-emerald-600"></i> <span class="text-emerald-800">回答正確！</span>';
        } else {
            expBox.className = 'p-4 rounded-2xl border bg-rose-50/90 border-rose-200 space-y-1.5';
            badge.innerHTML = '<i class="fa-solid fa-circle-exclamation text-rose-600"></i> <span class="text-rose-800">答錯囉，看看解析吧！</span>';
        }
        expText.textContent = q.explanation;
    } else {
        expBox.classList.add('hidden');
    }

    // 底部按鈕控制（對應設計圖：若為最後一題則只有「成績」此一按鈕）
    const btnPrev = document.getElementById('btn-prev-q');
    const btnNext = document.getElementById('btn-next-q');
    const btnFinish = document.getElementById('btn-finish-q');

    if (currentQuestionIndex === quizQuestions.length - 1) {
        btnPrev.classList.add('hidden');
        btnNext.classList.add('hidden');
        btnFinish.classList.remove('hidden');
    } else {
        btnPrev.classList.remove('hidden');
        btnNext.classList.remove('hidden');
        btnFinish.classList.add('hidden');
        
        btnPrev.disabled = currentQuestionIndex === 0;
        btnPrev.classList.toggle('opacity-40', currentQuestionIndex === 0);
    }
}

function selectAnswer(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    renderQuestion();
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

// ==================== 成績結算渲染 ====================
function showResult() {
    let correctCount = 0;
    quizQuestions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) correctCount++;
    });

    const score = Math.round((correctCount / quizQuestions.length) * 100);
    document.getElementById('result-score').textContent = score;
    document.getElementById('result-stats').textContent = `共 ${quizQuestions.length} 題，答對 ${correctCount} 題`;

    const titleEl = document.getElementById('result-title');
    const msgEl = document.getElementById('result-message');
    const iconBox = document.getElementById('result-icon-box');

    if (score >= 80) {
        titleEl.textContent = '🍂 淡江秋冬生態達人！';
        msgEl.textContent = '太優秀了！你已掌握照片中植物的辨識特徵與觀察方法，繼續到校園裡尋找更多植物吧！';
        iconBox.className = 'w-20 h-20 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-4xl';
        iconBox.innerHTML = '<i class="fa-solid fa-trophy"></i>';
    } else if (score >= 60) {
        titleEl.textContent = '🍁 校園植物觀察見習生！';
        msgEl.textContent = '表現不錯喔！你已經掌握了大部分秋冬植物的特色，只要再多留意一點落葉與果實的細節就能拿滿分了！';
        iconBox.className = 'w-20 h-20 mx-auto rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-4xl';
        iconBox.innerHTML = '<i class="fa-solid fa-medal"></i>';
    } else {
        titleEl.textContent = '🌱 秋冬探險剛起步！';
        msgEl.textContent = '別氣餒！秋冬季的植物變化藏在許多細節裡，建議先回到「秋冬圖鑑」點擊季節卡片看看解析，再來挑戰一次！';
        iconBox.className = 'w-20 h-20 mx-auto rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-4xl';
        iconBox.innerHTML = '<i class="fa-solid fa-seedling"></i>';
    }

    navigateTo('result');
}
