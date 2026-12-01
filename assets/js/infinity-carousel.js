function initCarousel(root, { speed = 40 } = {}) {
    const track = root.querySelector('.carousel-list');
    const items = [...track.children];
    const count = items.length;

    // Клонируем весь набор для бесшовности
    items.forEach(item => track.appendChild(item.cloneNode(true)));

    let x = 0;        // текущий сдвиг
    let setWidth = 0; // ширина одного набора слайдов (с gap)
    let last = 0;

    function measure() {
        const w = items[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        setWidth = count * (w + gap);
    }

    function loop(t) {
        if (!last) last = t;
        const dt = (t - last) / 1000; // секунды
        last = t;

        x -= speed * dt; // speed — px/сек, минус = влево

        // Как только уехали на ширину набора — мгновенный сброс
        if (-x >= setWidth) x += setWidth;

        track.style.transform = `translateX(${x}px)`;
        requestAnimationFrame(loop);
    }

    measure();
    requestAnimationFrame(loop);

    window.addEventListener('resize', measure);
}

document.querySelectorAll('.project-carousel').forEach(el => initCarousel(el));