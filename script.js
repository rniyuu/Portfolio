const desktop = document.querySelector('.desktop');
const windows = document.querySelectorAll('.window');

let topZ = 10;

// ウィンドウを最前面に表示
function bringToFront(win) {
    win.style.zIndex = ++topZ;
}

// ウィンドウが画面外に出ないようにする
function keepInside(win) {
    win.style.left = Math.max(
        0,
        Math.min(
            win.offsetLeft,
            desktop.clientWidth - win.offsetWidth
        )
    ) + 'px';

    win.style.top = Math.max(
        0,
        Math.min(
            win.offsetTop,
            desktop.clientHeight - win.offsetHeight
        )
    ) + 'px';

    win.style.right = 'auto';
    win.style.bottom = 'auto';
}

// ナビゲーションからウィンドウを開く
document.querySelectorAll('[data-open]').forEach(button => {
    button.addEventListener('click', () => {

        // ロゴをタップした場合はランダムに再配置
        if (button.classList.contains('logo')) {

            randomizeWindowPositions();

            windows.forEach(item => {
                item.style.removeProperty('z-index');
            });

            topZ = 10;
        }
        const win = document.getElementById(button.dataset.open);

        win.getAnimations().forEach(animation => animation.cancel());
        win.classList.remove('closing');
        win.hidden = false;
        if (win.id === 'home') {

            document.getElementById('favorite1').hidden = false;
            document.getElementById('favorite2').hidden = false;
            document.getElementById('contact').hidden = false;
            document.getElementById('IMG_8787').hidden = false;

            windows.forEach(item => {
                if (!item.hidden) {

                    if (item.classList.contains('closing')) {
                        item.getAnimations().forEach(animation => animation.cancel());
                        item.classList.remove('closing');
                    }

                    keepInside(item);
                }
            });
        }
        keepInside(win);
        bringToFront(win);

        document.querySelectorAll('nav button').forEach(item => {
            item.classList.toggle(
                'active',
                item.dataset.open === win.id
            );
        });
    });
});

windows.forEach(win => {

    // ×ボタンでフェードアウトして閉じる
    win.querySelector('.close').addEventListener('click', () => {

        // フェードアウト中の連打を防止
        if (win.classList.contains('closing')) return;

        win.classList.add('closing');

        // 出現アニメーションを解除
        win.classList.remove('appear', 'profile-appear');

        // フェードアウト
        const animation = win.animate(
            [
                { opacity: 1 },
                { opacity: 0 }
            ],
            {
                duration: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 0 : 300,
                easing: 'ease-out',
                fill: 'forwards'
            }
        );

        // アニメーション終了後に非表示
        animation.onfinish = () => {

            win.hidden = true;

            animation.cancel();

            win.classList.remove('closing');

            document.querySelector(
                `nav [data-open="${win.id}"]`
            )?.classList.remove('active');

        };

    });
    // クリックしたウィンドウを最前面に表示
    win.addEventListener('pointerdown', () => {
        bringToFront(win);
    });

    const bar = win.querySelector('.titlebar');

    // ウィンドウのドラッグ移動
    bar.addEventListener('pointerdown', event => {

        if (
            event.target.closest('button') ||
            event.button !== 0
        ) return;

        const startX = event.clientX;
        const startY = event.clientY;

        const left = win.offsetLeft;
        const top = win.offsetTop;

        bar.setPointerCapture(event.pointerId);

        function move(e) {

            win.style.right = 'auto';
            win.style.bottom = 'auto';
            win.style.left = Math.max(
                0,
                Math.min(
                    left + e.clientX - startX,
                    desktop.clientWidth - win.offsetWidth
                )
            ) + 'px';

            win.style.top = Math.max(
                0,
                Math.min(
                    top + e.clientY - startY,
                    desktop.clientHeight - win.offsetHeight
                )
            ) + 'px';
        }

        function end() {
            bar.removeEventListener('pointermove', move);
            bar.removeEventListener('pointerup', end);
            bar.removeEventListener('pointercancel', end);
            bar.removeEventListener('lostpointercapture', end);
        }

        bar.addEventListener('pointermove', move);
        bar.addEventListener('pointerup', end);
        bar.addEventListener('pointercancel', end);
        bar.addEventListener('lostpointercapture', end);
    });
});

// ブラウザのサイズ変更時に位置を調整
window.addEventListener('resize', () => {
    windows.forEach(win => {
        if (!win.hidden) {
            keepInside(win);
        }
    });
});

// ========================================
// サブウィンドウを順番に表示
// ========================================

function playWindowAnimation() {

    const windowOrder = window.innerWidth <= 700
        ? [
            'home',
            'contact',
            'favorite1',
            'IMG_8787',
            'favorite2'
        ]
        : [
            'home',
            'favorite1',
            'favorite2',
            'contact',
            'IMG_8787'
        ];
    windowOrder.forEach((id, i) => {

        const win = document.getElementById(id);

        // アニメーションをリセット
        win.classList.remove('appear');

        // アニメーションを再実行できるようにする
        void win.offsetWidth;

        // 表示するまでの時間
        win.style.setProperty(
            '--appear-delay',
            `${i * 200}ms`
        );

        // アニメーション開始
        win.classList.add('appear');

    });

}


// ========================================
// サブウィンドウのランダム配置
// ========================================

function randomizeWindowPositions() {

    // PC・スマホの判定
    const isMobile = window.matchMedia(
        '(max-width: 700px)'
    ).matches;

    // ランダム配置の範囲
    const range = isMobile ? 20 : 100;

    windows.forEach(win => {

        // 現在の位置をリセット
        win.style.removeProperty('left');
        win.style.removeProperty('right');
        win.style.removeProperty('top');
        win.style.removeProperty('bottom');

        // 非表示のウィンドウは一時的に表示
        const wasHidden = win.hidden;
        win.hidden = false;

        // CSSで設定された初期位置を取得
        const baseX = win.offsetLeft;
        const baseY = win.offsetTop;

        // ランダムな移動距離を生成
        const randomX = Math.round(
            (Math.random() * 2 - 1) * range
        );

        const randomY = Math.round(
            (Math.random() * 2 - 1) * range
        );

        // ランダム配置
        win.style.left = `${baseX + randomX}px`;
        win.style.top = `${baseY + randomY}px`;

        win.style.right = 'auto';
        win.style.bottom = 'auto';

        // 画面外へのはみ出しを防止
        keepInside(win);

        // 元の表示状態に戻す
        win.hidden = wasHidden;

    });
}
// サイトを開いたときに実行

randomizeWindowPositions();
playWindowAnimation();

// HOMEに戻ったときに再実行

document.querySelectorAll('[data-open="home"]')
    .forEach(button => {

        button.addEventListener('click', () => {

            playWindowAnimation();

        });

    });


// ブラウザの戻るボタンで戻った場合

window.addEventListener('pageshow', event => {

    if (event.persisted) {
        playWindowAnimation();
    }

});

// ========================================
// Fluid Cursor Effect - 軽量版
// ========================================

function initFluidCursor() {

    const preference = window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    if (!preference.matches) return;

    const settings = {
        density: 1.2,
        spread: 5,
        life: 450,
        size: 2,
        glow: 5,
        headSize: 2,    //  マウスカーソルの大きさ
        maxParticles: 600
    };

    const canvas = document.createElement('canvas');

    canvas.id = 'fluid-cursor';
    canvas.setAttribute('aria-hidden', 'true');

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    document.body.appendChild(canvas);

    let width;
    let height;

    let particles = [];

    let mouseX = 0;
    let mouseY = 0;

    let previousX = null;
    let previousY = null;

    let visible = false;

    // ========================================
    // 描画解像度を調整
    // ========================================

    function resize() {

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

    }

    resize();

    window.addEventListener('resize', resize);

    // ========================================
    // 発光テクスチャを事前に生成
    // ========================================

    const texture = document.createElement('canvas');

    texture.width = 64;
    texture.height = 64;

    const textureCtx = texture.getContext('2d');

    const gradient = textureCtx.createRadialGradient(
        32, 32, 0,
        32, 32, 32
    );

    gradient.addColorStop(0, '#FFFFFF');
    gradient.addColorStop(0.1, '#FFFDEB');
    gradient.addColorStop(0.25, '#FFF8C2');
    gradient.addColorStop(0.45, '#FFF0A380');
    gradient.addColorStop(0.7, '#FFE68020');
    gradient.addColorStop(1, '#FFE68000');

    textureCtx.fillStyle = gradient;
    textureCtx.fillRect(0, 0, 64, 64);

    // ========================================
    // 粒子を生成
    // ========================================

    function createParticle(x, y, now) {

        particles.push({

            x: x + (Math.random() - 0.5)
                * settings.spread,

            y: y + (Math.random() - 0.5)
                * settings.spread,

            vx: (Math.random() - 0.5) * 0.5,

            vy: (Math.random() - 0.5) * 0.5,

            size: Math.random() * settings.size + 0.5,

            birth: now,

            life: settings.life
                * (0.5 + Math.random() * 0.5)

        });

    }

    // ========================================
    // カーソルの位置を取得
    // ========================================

    document.addEventListener('pointermove', event => {

        if (
            event.pointerType !== 'mouse' ||
            !preference.matches
        ) return;

        mouseX = event.clientX;
        mouseY = event.clientY;

        visible = true;

        document.body.classList.add('fluid-enabled');

    }, { passive: true });

    // ========================================
    // カーソルを非表示
    // ========================================

    function hideCursor() {

        visible = false;

        previousX = null;
        previousY = null;

        document.body.classList.remove('fluid-enabled');

    }

    document.documentElement.addEventListener(
        'pointerleave',
        hideCursor
    );

    window.addEventListener('blur', hideCursor);

    preference.addEventListener('change', hideCursor);

    // ========================================
    // アニメーション
    // ========================================

    let lastTime = performance.now();

    function animate(now) {

        requestAnimationFrame(animate);

        const delta = Math.min(
            (now - lastTime) / 16.67,
            3
        );

        lastTime = now;

        ctx.clearRect(0, 0, width, height);

        if (!preference.matches) {

            particles = [];
            return;

        }

        // 1フレームにつき1回だけ粒子を生成
        if (visible) {

            if (previousX === null) {

                previousX = mouseX;
                previousY = mouseY;

            }

            const dx = mouseX - previousX;
            const dy = mouseY - previousY;

            const distance = Math.hypot(dx, dy);

            const steps = Math.min(
                60,
                Math.ceil(distance * settings.density)
            );

            for (let i = 0; i < steps; i++) {

                const progress = (i + 1) / steps;

                createParticle(
                    previousX + dx * progress,
                    previousY + dy * progress,
                    now
                );

            }

            previousX = mouseX;
            previousY = mouseY;

        }

        if (particles.length > settings.maxParticles) {

            particles.splice(
                0,
                particles.length - settings.maxParticles
            );

        }

        ctx.globalCompositeOperation = 'lighter';

        // 粒子を描画
        for (let i = particles.length - 1; i >= 0; i--) {

            const particle = particles[i];

            const progress =
                (now - particle.birth) / particle.life;

            if (progress >= 1) {

                particles[i] = particles[particles.length - 1];
                particles.pop();

                continue;

            }

            particle.x += particle.vx * delta;
            particle.y += particle.vy * delta;

            const size =
                particle.size * settings.glow
                * (1 - progress * 0.5);

            ctx.globalAlpha =
                (1 - progress) ** 1.5;

            ctx.drawImage(
                texture,
                particle.x - size / 2,
                particle.y - size / 2,
                size,
                size
            );

        }

        // カーソル先端
        if (visible) {

            ctx.globalAlpha = 1;

            const size = settings.headSize * 8;

            ctx.drawImage(
                texture,
                mouseX - size / 2,
                mouseY - size / 2,
                size,
                size
            );

        }

        ctx.globalAlpha = 1;

    }

    requestAnimationFrame(animate);

}

initFluidCursor();

document.querySelector('[data-open="profile"]')
    .addEventListener('click', () => {

        const profile = document.getElementById('profile');

        // アニメーションをリセット
        profile.classList.remove('profile-appear');

        void profile.offsetWidth;

        // アニメーションを実行
        profile.classList.add('profile-appear');

    });

// ========================================
// 画像の無断保存防止
// ========================================

// 画像上での右クリックを禁止
document.addEventListener('contextmenu', event => {

    if (event.target.closest('img, .art, .gallery-image')) {
        event.preventDefault();
    }

});

// 画像のドラッグ保存を禁止
document.addEventListener('dragstart', event => {

    if (event.target.closest('img')) {
        event.preventDefault();
    }

});

// ========================================
// ページトップに戻るボタン
// ========================================

const pageTop = document.getElementById('page-top');

if (pageTop) {

    pageTop.hidden = false;

    function updatePageTop() {

        // 300pxスクロールしたら表示
        pageTop.classList.toggle(
            'show',
            window.scrollY > 300
        );

    }

    window.addEventListener(
        'scroll',
        updatePageTop,
        { passive: true }
    );

    pageTop.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'
        });

    });

    updatePageTop();
}