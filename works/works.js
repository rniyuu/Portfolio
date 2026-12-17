// ========================================
// 作品データ
// ========================================

const works = [
    {
        image: "./meishi.png",
        title: "名刺",
        date: "2025.06",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "学校に入学して最初にデザインに制作した、思い入れのある作品です。雲の上の空をイメージしました。雲は楕円ツールで表現しました。"
    },

    {
        image: "./zutomayo.jpg",
        title: "ライブチケット風デザイン",
        date: "2026.02",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "音楽バンド「ずっと真夜中でいいのに。(ZUTOMAYO)」が2026年に開催した日本・アジアツアー「坐・ZOMBIE CRAB LABO」の世界観をもとに、オリジナルのライブチケットを制作しました。"
    },

    {
        image: "./zikosyoukaika-do.jpg",
        title: "進級展用自己紹介ボード",
        date: "2026.02",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "好きな青系の色を、背景まで詰め込みたくさんこだわったお気に入りの作品です。"
    },

    {
        image: "./sinkyutenbu-su.png",
        title: "実際の進級展の様子",
        date: "2026.02.01",
        category: "image",
        description: "A3サイズのボードなので、特に文字のサイズを気をつけました。"
    },

    {
        image: "./sinkyuten.jpg",
        title: "進級展ポスター[Unlimited]",
        date: "2025.11",
        category: "Poster Design",
        tools: "Illustrator",
        description: "テーマ「Unlimited(無限の・制限のない)」から、果てしなく広い宇宙をイメージしたポスターです。「Try 1 time,make it Art.(直訳：一度やってみて、それをアートにしよう)」というキャッチコピーにT1A(クラス名)を隠してます。"
    },

    {
        image: "./sotugyouten.png",
        title: "卒業展ポスター[My mode]",
        date: "2026.09",
        category: "Poster Design",
        tools: "Illustrator",
        description: "Web・IT科といえばPCだなと思い、キーボードをデザインに取り入れました。キーボードの「M」のところに「My mode」、「T」のところにクラス名の「T2A」の文字を入れるなど、細部にもこだわりました。"
    },

    {
        image: "./karenda-.jpg",
        title: "カレンダー",
        date: "2025.11",
        category: "Calendar Design",
        tools: "Illustrator",
        description: "試験までの日めくりカレンダーです。Illustratorの技法を紹介する動画を参考に、複数の図形を組み合わせて泡の中に数字が紛れている表現をしました。円のバランスを意識しました。"
    },

    {
        image: "./karutahako.png",
        title: "「アレのなまえかるた」パッケージ",
        date: "2026.01",
        category: "Package Design",
        tools: "Illustrator",
        description: "「実際に売ってそう」を目指して会社名、注意事項、遊び方説明サイトなど細部までこだわりつくしました。QRコードも実際に読み込め、カード説明や遊び方が書かれています。"
    },

    {
        image: "./karuta1.jpg",
        title: "「アレのなまえかるた」1/4",
        date: "2026.01",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "2025年度の進級展に向けて、かるたを題材に制作したオリジナルかるたです。正式名称があまり知られてないものを集めてかるたにしました。統一感と見やすさを意識し、大人から子どもまで楽しめるよう工夫しました。"
    },

    {
        image: "./karuta2.jpg",
        title: "「アレのなまえかるた」2/4",
        date: "2026.01",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "2025年度の進級展に向けて、かるたを題材に制作したオリジナルかるたです。正式名称があまり知られてないものを集めてかるたにしました。統一感と見やすさを意識し、大人から子どもまで楽しめるよう工夫しました。"
    },

    {
        image: "./karuta3.jpg",
        title: "「アレのなまえかるた」3/4",
        date: "2026.01",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "2025年度の進級展に向けて、かるたを題材に制作したオリジナルかるたです。正式名称があまり知られてないものを集めてかるたにしました。統一感と見やすさを意識し、大人から子どもまで楽しめるよう工夫しました。"
    },

    {
        image: "./karuta4.jpg",
        title: "「アレのなまえかるた」4/4",
        date: "2026.01",
        category: "Graphic Design",
        tools: "Illustrator",
        description: "2025年度の進級展に向けて、かるたを題材に制作したオリジナルかるたです。正式名称があまり知られてないものを集めてかるたにしました。統一感と見やすさを意識し、大人から子どもまで楽しめるよう工夫しました。"
    },

    {
        image: "../image/Illust01.jpg",
        title: "Sky星を紡ぐ子どもたち",
        date: "2023.03",
        category: "Illustration",
        tools: "Illustrator",
        description: "「Sky星を紡ぐ子どもたち」というゲームのアバターを描きました。"
    },

    /*
    {
        image: "image",
        title: "作品",
        date: "制作年月",
        category: "",
        tools: "Illustrator",
        description: "作品のコンセプトや工夫した点"
    },

    Web Design	Webデザイン	Webサイト
    Graphic Design	グラフィックデザイン	印刷物・平面デザイン全般
    Poster Design	ポスターデザイン	進級展・卒業展ポスター
    Package Design	パッケージデザイン	カルタの箱・商品の外装
    Card Design	カードデザイン	カルタ・名刺
    Editorial Design	エディトリアルデザイン	冊子・リーフレット
    Calendar Design	カレンダーデザイン	カレンダー
    Logo Design	ロゴデザイン	ロゴマーク
    UI Design	UIデザイン	Webサイトやアプリの操作画面
    Motion Graphics	モーショングラフィックス	After Effectsでの映像制作
    Illustration	イラストレーション	イラスト作品
    Photography	写真	撮影作品
    */
];


// ========================================
// HTMLの要素を取得
// ========================================

const spread = document.getElementById('spread');
const layer = document.getElementById('turn-layer');

const prev = document.getElementById('prev');
const next = document.getElementById('next');
const counter = document.getElementById('counter');

const mobile = matchMedia('(max-width: 700px)');

const dialog = document.getElementById('preview');

let index = 0;
let busy = false;


// ========================================
// ページ番号・表示枚数
// ========================================

// 1 → 01 のように表示する
const pad = n => String(n).padStart(2, '0');

// PCは2ページ、スマホは1ページ
const step = () => mobile.matches ? 1 : 2;


// ========================================
// 本の1ページを作成
// ========================================

function makePage(i, side) {

    const work = works[i];

    const page = document.createElement('article');

    page.className = `page ${side}`;

    // 作品が存在しない場合は空白ページ
    if (!work) {
        return page;
    }
    page.innerHTML = `
        <div class="page-top">
            <span>WORK / ${pad(i + 1)}</span>
            <span>PORTFOLIO</span>
        </div>

        <button class="art" type="button" disabled>
            <span class="art-placeholder">
                IMAGE ${pad(i + 1)}
            </span>
        </button>

        <div class="work-info">
            <h2></h2>
            <p class="work-meta"></p>
            <p class="tools"></p>
            <p class="description"></p>
        </div>

        <div class="page-number">
            <span>SELECTED WORKS</span>
            <span>${pad(i + 1)}</span>
        </div>
    `;

    // 作品情報を表示
    page.querySelector('h2').textContent = work.title;

    page.querySelector('.work-meta').textContent =
        `${work.date} / ${work.category}`;

    page.querySelector('.tools').textContent =
        `TOOLS : ${work.tools}`;

    page.querySelector('.description').textContent =
        work.description;


    // ====================================
    // 作品画像の読み込み
    // ====================================

    const art = page.querySelector('.art');

    const img = new Image();

    img.alt = work.title;

    img.onload = () => {

        art.append(img);

        art.querySelector('span').hidden = true;

        art.disabled = false;
    };

    img.src = work.image;


    // ====================================
    // 画像クリックで拡大表示
    // ====================================

    art.addEventListener('click', () => {

        openPreview(work);

    });
    return page;
}


// ========================================
// 現在のページを表示
// ========================================

function render() {

    // 左ページ
    spread.replaceChildren(
        makePage(index, 'left')
    );

    // PCの場合は右ページも表示
    if (!mobile.matches) {

        spread.append(
            makePage(index + 1, 'right')
        );

    }

    // 作品数を自動取得
    const total = pad(works.length);

    counter.textContent = mobile.matches

        ? `${pad(index + 1)} / ${total}`

        : `${pad(index + 1)}–${pad(
            Math.min(index + 2, works.length)
        )} / ${total}`;

    prev.disabled = busy || index === 0;

    next.disabled = busy || index + step() >= works.length;

}

// ========================================
// ページめくりアニメーション
// ========================================

function turn(direction) {

    const target = index + direction * step();

    // 連打や範囲外への移動を防止
    if (
        busy ||
        target < 0 ||
        target >= works.length
    ) return;

    busy = true;

    const old = index;

    // めくる紙を作成
    const leaf = document.createElement('div');

    leaf.className =
        `leaf ${direction > 0 ? 'forward' : 'backward'}`;


    // 紙の表側
    const front = makePage(

        old + (
            !mobile.matches && direction > 0 ? 1 : 0
        ),

        direction > 0 && !mobile.matches
            ? 'right'
            : 'left'
    );


    // 紙の裏側
    const reverse = makePage(

        target + (
            !mobile.matches && direction < 0 ? 1 : 0
        ),

        direction < 0 && !mobile.matches
            ? 'right'
            : 'left'
    );

    reverse.classList.add('reverse');

    leaf.append(front, reverse);

    leaf.inert = true;

    index = target;

    render();


    // めくっていない側のページを残す
    if (!mobile.matches) {

        if (direction > 0) {

            spread.firstElementChild.replaceWith(
                makePage(old, 'left')
            );

        } else {

            spread.lastElementChild.replaceWith(
                makePage(old + 1, 'right')
            );
        }
    }

    layer.append(leaf);


    // ====================================
    // アニメーション終了後の処理
    // ====================================

    let finished = false;

    function finish() {

        if (finished) return;

        finished = true;

        leaf.remove();

        busy = false;

        if (!mobile.matches) {
            index -= index % 2;
        }

        render();
    }

    leaf.addEventListener(
        'animationend',
        finish,
        { once: true }
    );

    setTimeout(finish, 850);
}


// ========================================
// PREV・NEXTボタン
// ========================================

prev.addEventListener('click', () => {
    turn(-1);
});

next.addEventListener('click', () => {
    turn(1);
});


// ========================================
// キーボードの左右キーでページ移動
// ========================================

document.addEventListener('keydown', e => {

    if (
        bookView.hidden ||
        dialog.open ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
    ) return;

    if (e.key === 'ArrowRight') {

        e.preventDefault();

        turn(1);

    }

    if (e.key === 'ArrowLeft') {

        e.preventDefault();

        turn(-1);

    }

});

// ========================================
// スマホ・PCの表示切り替え
// ========================================

mobile.addEventListener('change', () => {

    if (!busy) {

        if (!mobile.matches) {
            index -= index % 2;
        }

        render();
    }
});


// ========================================
// 画像の拡大表示を閉じる
// ========================================

document.getElementById('close-preview')
    .addEventListener('click', () => {

        dialog.close();
    });


// ========================================
// 最初のページを表示
// ========================================

render();

// ========================================
// BOOK VIEW / GRID VIEW
// ========================================

const bookView = document.getElementById('book-view');
const gridView = document.getElementById('grid-view');

const bookViewBtn = document.getElementById('book-view-btn');
const gridViewBtn = document.getElementById('grid-view-btn');

const gallery = document.getElementById('gallery');
const categoryFilter = document.getElementById('category-filter');
const galleryCount = document.getElementById('gallery-count');

let currentCategory = 'ALL';


// ========================================
// 作品数を表示
// ========================================

document.getElementById('total-works').textContent =
    `${works.length} WORKS`;

document.getElementById('archive-footer').textContent =
    `DESIGN ARCHIVE / 01–${pad(works.length)}`;


// ========================================
// 表示形式の切り替え
// ========================================

function changeView(mode) {

    const isBook = mode === 'book';

    bookView.hidden = !isBook;
    gridView.hidden = isBook;

    bookViewBtn.classList.toggle('active', isBook);
    gridViewBtn.classList.toggle('active', !isBook);

    bookViewBtn.setAttribute('aria-pressed', isBook);
    gridViewBtn.setAttribute('aria-pressed', !isBook);

}

bookViewBtn.addEventListener('click', () => {

    changeView('book');

});

gridViewBtn.addEventListener('click', () => {

    changeView('grid');

});


// ========================================
// 画像の拡大表示
// ========================================

function openPreview(work) {

    document.getElementById('preview-image').src =
        work.image;

    document.getElementById('preview-image').alt =
        work.title;

    document.getElementById('preview-title').textContent =
        work.title;

    document.getElementById('preview-meta').textContent =
        [work.date, work.category, work.tools]
            .filter(Boolean)
            .join(' / ');

    document.getElementById('preview-description').textContent =
        work.description || '';

    dialog.showModal();

}


// ========================================
// カテゴリーを自動取得
// ========================================

const categories = [

    'ALL',

    ...new Set(
        works.map(work => work.category).filter(Boolean)
    )

];


// ========================================
// カテゴリーボタンを生成
// ========================================

categories.forEach(category => {

    const button = document.createElement('button');

    button.type = 'button';

    button.textContent = category.toUpperCase();

    button.classList.toggle(
        'active',
        category === currentCategory
    );

    button.setAttribute(
        'aria-pressed',
        category === currentCategory
    );

    button.addEventListener('click', () => {

        currentCategory = category;

        categoryFilter.querySelectorAll('button')
            .forEach(item => {

                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');

            });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        renderGallery();

    });

    categoryFilter.appendChild(button);

});


// ========================================
// 作品一覧を生成
// ========================================

function renderGallery() {

    gallery.replaceChildren();

    let count = 0;

    works.forEach((work, i) => {

        // カテゴリーが一致する作品のみ表示
        if (
            currentCategory !== 'ALL' &&
            work.category !== currentCategory
        ) return;

        count++;

        const card = document.createElement('article');

        card.className = 'gallery-card';

        card.innerHTML = `

            <div class="gallery-titlebar">
                <span class="gallery-filename"></span>
                <span>□</span>
            </div>

            <button class="gallery-image" type="button">

                <img loading="lazy" alt="">

                <span class="gallery-overlay">
                    PREVIEW ↗
                </span>

            </button>

            <div class="gallery-info">

                <span class="gallery-number"></span>

                <h3></h3>

                <p class="gallery-meta"></p>

            </div>

        `;

        // ファイル名
        card.querySelector('.gallery-filename').textContent =
            work.image.split('/').pop();

        // 作品番号
        card.querySelector('.gallery-number').textContent =
            `WORK / ${pad(i + 1)}`;

        // 作品タイトル
        card.querySelector('h3').textContent =
            work.title;

        // 制作年月・カテゴリー
        card.querySelector('.gallery-meta').textContent =
            `${work.date} / ${work.category}`;

        // 画像
        const image = card.querySelector('img');

        image.src = work.image;
        image.alt = work.title;

        // 画像クリックで拡大
        card.querySelector('.gallery-image')
            .addEventListener('click', () => {

                openPreview(work);

            });

        gallery.appendChild(card);

    });

    galleryCount.textContent =
        `${pad(count)} FILES FOUND`;

}


// ========================================
// 最初の作品一覧を生成
// ========================================

renderGallery();

// 星の色
const starColors = [
    '#FFFFFF',
    '#A6C8FF',
    '#7DDFFF',
    '#C7B8ED',
    '#FF5252',
    '#FF8FA3',
    '#FFB6E6',
    '#FFD580',
    '#A5FFE0'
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