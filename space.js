import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// ========================================
// Three.js 3D星空
// ========================================

function initSpaceBackground() {

    if (typeof THREE === 'undefined') return;

    const spaceSettings = {
        count: 14000,   // 星の数
        size: 5.5,  // 星の大きさ
        opacity: 1, // 星の透明度
        depth: 2000,
        mouseMove: 250,
        tiltMove: 180,
        smoothness: 0.035,
        rotationSpeed: 0.0003,

        repelRadius: 400,
        repelStrength: 10,
        repelSmoothness: 0.08
    };

    const isMobile = window.matchMedia(
        '(pointer: coarse)'
    ).matches;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    // 背景の入れ物
    const spaceBackground = document.createElement('div');

    spaceBackground.id = 'space-background';
    spaceBackground.setAttribute('aria-hidden', 'true');

    document.body.prepend(spaceBackground);


    // ========================================
    // 3D空間
    // ========================================

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        1,
        5000
    );

    camera.position.z = 900;


    // ========================================
    // レンダラー
    // ========================================

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: false
        });
    } catch (error) {

        spaceBackground.remove();
        return;

    }

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1)
    );

    renderer.setClearColor(0x000000, 0);

    spaceBackground.appendChild(renderer.domElement);


    // 星の形ごとにテクスチャを生成
    function createStarTexture(shape) {

        const canvas = document.createElement('canvas');

        canvas.width = 128;
        canvas.height = 128;

        const ctx = canvas.getContext('2d');

        ctx.translate(64, 64);

        // 発光
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 12;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#FFFFFF';

        ctx.beginPath();

        switch (shape) {

            // ✦ キラキラ
            case 'sparkle':

                ctx.moveTo(0, -54);
                ctx.quadraticCurveTo(5, -5, 54, 0);
                ctx.quadraticCurveTo(5, 5, 0, 54);
                ctx.quadraticCurveTo(-5, 5, -54, 0);
                ctx.quadraticCurveTo(-5, -5, 0, -54);

                ctx.closePath();
                ctx.fill();

                break;

            // ● 丸
            case 'circle':

                ctx.arc(0, 0, 28, 0, Math.PI * 2);
                ctx.fill();

                break;

            // ■ 四角
            case 'square':

                ctx.fillRect(-24, -24, 48, 48);

                break;

            // ◆ ダイヤ
            case 'diamond':

                ctx.moveTo(0, -40);
                ctx.lineTo(40, 0);
                ctx.lineTo(0, 40);
                ctx.lineTo(-40, 0);

                ctx.closePath();
                ctx.fill();

                break;

            // ＋ 十字
            case 'cross':

                ctx.fillRect(-5, -36, 10, 72);
                ctx.fillRect(-36, -5, 72, 10);

                break;

            // ○ リング
            case 'ring':

                ctx.lineWidth = 7;
                ctx.arc(0, 0, 32, 0, Math.PI * 2);
                ctx.stroke();

                break;

        }

        return new THREE.CanvasTexture(canvas);

    }


    // 星の形と出現割合
    const starShapes = [
        { texture: createStarTexture('sparkle'), ratio: 0.40 },
        { texture: createStarTexture('circle'), ratio: 0.25 },
        { texture: createStarTexture('square'), ratio: 0.10 },
        { texture: createStarTexture('diamond'), ratio: 0.10 },
        { texture: createStarTexture('cross'), ratio: 0.10 },
        { texture: createStarTexture('ring'), ratio: 0.05 }
    ];

    // ========================================
    // 星の色
    // ========================================

    const spaceColors = [
        new THREE.Color('#FFFFFF'), // 白
        new THREE.Color('#FFFFFF'),
        new THREE.Color('#FFFFFF'),
        new THREE.Color('#D6E8FF'), // 淡い青
        new THREE.Color('#82B4FF'), // 青
        new THREE.Color('#7DDFFF'), // 水色
        new THREE.Color('#B39DFF'), // 紫
        new THREE.Color('#D5B6FF'), // ラベンダー
        new THREE.Color('#FF5252'), // 赤
        new THREE.Color('#FF8FA3'), // ピンク
        new THREE.Color('#FFB6E6'), // 淡いピンク
        new THREE.Color('#FFD580'), // 黄色
        new THREE.Color('#FF9F68'), // オレンジ
        new THREE.Color('#A5FFE0')  // ミント
    ];

    // ========================================
    // 星のグループを生成
    // ========================================

    const spaceGroup = new THREE.Group();

    scene.add(spaceGroup);

    function createStarLayer(count, size, opacity, texture) {
        const positions = [];
        const colors = [];

        for (let i = 0; i < count; i++) {

            // 星の3D座標
            const x = (Math.random() - 0.5) * 3600;
            const y = (Math.random() - 0.5) * 2600;
            const z = -Math.random() * spaceSettings.depth + 400;

            positions.push(x, y, z);

            const color = spaceColors[
                Math.floor(Math.random() * spaceColors.length)
            ];

            colors.push(color.r, color.g, color.b);

        }

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );

        geometry.setAttribute(
            'color',
            new THREE.Float32BufferAttribute(colors, 3)
        );

        const material = new THREE.PointsMaterial({
            size: size,
            map: texture,
            vertexColors: true,
            transparent: true,
            opacity: opacity,
            depthWrite: false,
            sizeAttenuation: true,
            blending: THREE.NormalBlending
        });

        const stars = new THREE.Points(
            geometry,
            material
        );

        // 星の元の位置を保存
        stars.userData.originalPositions =
            geometry.attributes.position.array.slice();

        spaceGroup.add(stars);

    }


    // ========================================
    // 大きさ・形の異なる星を配置
    // ========================================

    const starCount = isMobile
        ? 3500
        : spaceSettings.count;

    const starLayers = [

        // 小さい星
        { ratio: 0.75, size: 0.7, opacity: 0.3 },

        // 中くらいの星
        { ratio: 0.20, size: 2.5, opacity: 0.6 },

        // 大きい星
        { ratio: 0.045, size: 5, opacity: 0.6 },

        // 特に大きい星
        { ratio: 0.005, size: 10, opacity: 0.8 }

    ];

    starLayers.forEach(layer => {

        starShapes.forEach(shape => {

            createStarLayer(

                Math.floor(
                    starCount * layer.ratio * shape.ratio
                ),

                spaceSettings.size * layer.size,

                layer.opacity,

                shape.texture

            );

        });

    });
    // ========================================
    // カーソルの位置
    // ========================================

    let spaceMouseX = 0;
    let spaceMouseY = 0;

    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;

    const projectedStar = new THREE.Vector3();
    const originalStar = new THREE.Vector3();
    const displacedStar = new THREE.Vector3();
    const inverseMatrix = new THREE.Matrix4();
    function updateSpacePointer(event) {

        if (
            isMobile ||
            event.pointerType !== 'mouse' ||
            reducedMotion.matches
        ) return;

        spaceMouseX =
            (event.clientX / window.innerWidth - 0.5) * 2;

        spaceMouseY =
            (event.clientY / window.innerHeight - 0.5) * 2;

        pointerX = event.clientX;
        pointerY = event.clientY;
        pointerActive = true;

    }

    document.addEventListener(
        'pointermove',
        updateSpacePointer,
        { passive: true }
    );


    // ========================================
    // スマホの傾きで星空を動かす
    // ========================================

    let baseBeta = null;
    let baseGamma = null;

    function updateDeviceTilt(event) {

        if (!isMobile || reducedMotion.matches) return;

        if (event.beta === null || event.gamma === null) return;

        // 最初に持っている角度を基準にする
        if (baseBeta === null) {
            baseBeta = event.beta;
            baseGamma = event.gamma;
        }

        // 左右の傾き
        spaceMouseX = THREE.MathUtils.clamp(
            (event.gamma - baseGamma) / 30,
            -1,
            1
        );

        // 前後の傾き
        spaceMouseY = THREE.MathUtils.clamp(
            (event.beta - baseBeta) / 30,
            -1,
            1
        );

    }


    // 傾きセンサーを有効化
    if (isMobile && window.DeviceOrientationEvent) {

        // iPhoneなど、許可が必要な端末
        if (
            typeof DeviceOrientationEvent.requestPermission
            === 'function'
        ) {

            document.addEventListener('click', async () => {

                try {

                    const permission =
                        await DeviceOrientationEvent.requestPermission();

                    if (permission === 'granted') {

                        window.addEventListener(
                            'deviceorientation',
                            updateDeviceTilt
                        );

                    }

                } catch (error) {
                    console.warn('傾きセンサーを利用できません', error);
                }

            }, { once: true });

        } else {

            // Androidなど
            window.addEventListener(
                'deviceorientation',
                updateDeviceTilt
            );

        }

    }

    function resetSpacePointer() {

        if (isMobile) return;

        spaceMouseX = 0;
        spaceMouseY = 0;
        pointerActive = false;

    }

    document.documentElement.addEventListener(
        'pointerleave',
        resetSpacePointer
    );

    window.addEventListener(
        'blur',
        resetSpacePointer
    );
    // ========================================
    // カーソルから星を避けさせる
    // ========================================

    function repelStars() {

        const width = window.innerWidth;
        const height = window.innerHeight;

        const radius = spaceSettings.repelRadius;
        const strength = spaceSettings.repelStrength;
        const smooth = spaceSettings.repelSmoothness;

        spaceGroup.children.forEach(stars => {

            const attribute = stars.geometry.attributes.position;
            const positions = attribute.array;
            const originals = stars.userData.originalPositions;

            inverseMatrix.copy(stars.matrixWorld).invert();

            for (let i = 0; i < positions.length; i += 3) {

                let targetX = originals[i];
                let targetY = originals[i + 1];
                let targetZ = originals[i + 2];

                if (pointerActive && !reducedMotion.matches) {

                    // 星の元の位置を画面上の座標に変換
                    originalStar.set(
                        targetX,
                        targetY,
                        targetZ
                    );

                    projectedStar.copy(originalStar)
                        .applyMatrix4(stars.matrixWorld)
                        .project(camera);

                    const screenX =
                        (projectedStar.x + 1) * width / 2;

                    const screenY =
                        (1 - projectedStar.y) * height / 2;

                    // カーソルと星の距離
                    const dx = screenX - pointerX;
                    const dy = screenY - pointerY;

                    const distance = Math.hypot(dx, dy);

                    // カーソルの近くにある星だけ移動
                    if (
                        distance < radius &&
                        distance > 0.01 &&
                        projectedStar.z > -1 &&
                        projectedStar.z < 1
                    ) {

                        const force =
                            Math.pow(1 - distance / radius, 2)
                            * strength;

                        const offsetX = dx / distance * force;
                        const offsetY = dy / distance * force;

                        displacedStar.set(
                            projectedStar.x + offsetX * 2 / width,
                            projectedStar.y - offsetY * 2 / height,
                            projectedStar.z
                        );

                        displacedStar
                            .unproject(camera)
                            .applyMatrix4(inverseMatrix);

                        targetX = displacedStar.x;
                        targetY = displacedStar.y;
                        targetZ = displacedStar.z;

                    }

                }

                // 滑らかに移動・元の位置に戻る
                positions[i] +=
                    (targetX - positions[i]) * smooth;

                positions[i + 1] +=
                    (targetY - positions[i + 1]) * smooth;

                positions[i + 2] +=
                    (targetZ - positions[i + 2]) * smooth;

            }

            attribute.needsUpdate = true;

        });

    }

    let lastRepelTime = 0;
    function animateSpace() {

        requestAnimationFrame(animateSpace);

        if (!reducedMotion.matches) {

            // カメラを滑らかに移動
            const moveAmount = isMobile
                ? spaceSettings.tiltMove
                : spaceSettings.mouseMove;

            camera.position.x +=
                (spaceMouseX * moveAmount - camera.position.x)
                * spaceSettings.smoothness;

            camera.position.y +=
                (-spaceMouseY * moveAmount - camera.position.y)
                * spaceSettings.smoothness;

            // 星空全体をゆっくり回転
            spaceGroup.rotation.z += isMobile
                ? spaceSettings.rotationSpeed * 2
                : spaceSettings.rotationSpeed;

            // 星空の明滅
            const time = performance.now() * 0.001;

            spaceGroup.children.forEach((stars, i) => {

                stars.material.opacity =
                    0.75 + Math.sin(time * (0.8 + i * 0.4) + i * 2) * 0.25;

            });
        } else {

            camera.position.x = 0;
            camera.position.y = 0;

        }

        camera.lookAt(0, 0, 0);

        // 最新の3D座標を反映
        camera.updateMatrixWorld();
        spaceGroup.updateMatrixWorld(true);

        const now = performance.now();

        if (
            !isMobile &&
            !reducedMotion.matches &&
            now - lastRepelTime >= 33
        ) {

            repelStars();

            lastRepelTime = now;

        }

        renderer.render(scene, camera);
    }


    // ========================================
    // 画面サイズの変更
    // ========================================

    window.addEventListener('resize', () => {

        camera.aspect =
            window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    });

    animateSpace();

}

initSpaceBackground();
