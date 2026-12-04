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

        const win = document.getElementById(button.dataset.open);

        win.hidden = false;

        if (win.id === 'home') {

            document.getElementById('favorite1').hidden = false;
            document.getElementById('favorite2').hidden = false;
            document.getElementById('contact').hidden = false;
            document.getElementById('illust01').hidden = false;

            windows.forEach(item => {
                if (!item.hidden) {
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

    // ×ボタンで閉じる
    win.querySelector('.close').addEventListener('click', () => {

        win.hidden = true;

        document.querySelector(
            `nav [data-open="${win.id}"]`
        )?.classList.remove('active');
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
            'illust01',
            'favorite2'
        ]
        : [
            'home',
            'favorite1',
            'favorite2',
            'contact',
            'illust01'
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


// サイトを開いたときに実行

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
// カーソルの星エフェクト
// ========================================

// 星の色
const starColors = [
    '#011A49',
    '#627EB9',
    '#A6C8FF',
    '#C7B8ED',
    '#FFFFFF'
];

let lastStarTime = 0;


// カーソルを動かしたとき
document.addEventListener('pointermove', event => {

    // マウス以外では実行しない
    if (event.pointerType !== 'mouse') return;

    // アニメーション軽減設定
    if (
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) return;

    const now = performance.now();

    // 星が発生する間隔
    if (now - lastStarTime < 35) return;

    lastStarTime = now;


    // 一度に発生する星の数
    for (let i = 0; i < 4; i++) {

        createCursorStar(
            event.clientX,
            event.clientY
        );

    }

});


// ========================================
// 星を生成する
// ========================================

function createCursorStar(x, y) {

    const star = document.createElement('span');

    star.className = 'cursor-star';

    star.setAttribute('aria-hidden', 'true');


    // 星の大きさをランダムにする
    const size = Math.random() * 10 + 4;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;


    // 星の発生位置
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;


    // 星の色をランダムに選ぶ
    const color = starColors[
        Math.floor(Math.random() * starColors.length)
    ];

    star.style.setProperty('--star-color', color);


    // 星が散る方向をランダムにする
    const moveX = (Math.random() - 0.5) * 120;
    const moveY = (Math.random() - 0.5) * 120;

    star.style.setProperty('--move-x', `${moveX}px`);
    star.style.setProperty('--move-y', `${moveY}px`);


    // 星を画面に追加
    document.body.appendChild(star);


    // アニメーション終了後に削除
    setTimeout(() => {

        star.remove();

    }, 700);

}

// ========================================
// PROFILEを開いたときのアニメーション
// ========================================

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
// 背景のキラキラエフェクト
// ========================================

const sparkleLayer = document.createElement('div');

sparkleLayer.className = 'background-sparkles';
sparkleLayer.setAttribute('aria-hidden', 'true');

document.body.prepend(sparkleLayer);

// 星の色

const backgroundStarColors = [
    '#FFFFFF',
    '#FFFFFF',
    '#A6C8FF',
    '#C7B8ED',
    '#829BCB'
];


// 背景に星を配置

for (let i = 0; i < 40; i++) {

    const sparkle = document.createElement('span');

    sparkle.className = 'background-star';


    // 星の形

    const shapes = ['✦', '✧', '·', '+'];

    sparkle.textContent =
        shapes[Math.floor(Math.random() * shapes.length)];


    // 星の位置

    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;


    // 星の大きさ

    sparkle.style.setProperty(
        '--sparkle-size',
        `${Math.random() * 14 + 5}px`
    );


    // 星の色

    sparkle.style.setProperty(
        '--sparkle-color',
        backgroundStarColors[
        Math.floor(Math.random() * backgroundStarColors.length)
        ]
    );


    // 光る速度

    sparkle.style.setProperty(
        '--sparkle-duration',
        `${Math.random() * 4 + 2}s`
    );


    // 光るタイミング

    sparkle.style.setProperty(
        '--sparkle-delay',
        `${Math.random() * -6}s`
    );


    sparkleLayer.appendChild(sparkle);

}