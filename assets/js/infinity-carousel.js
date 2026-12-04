function initCarousel(root, { speed = 40 } = {}) {
    const track = root.querySelector('.carousel-list');
    const items = [...track.children];
    const count = items.length;
    if (!count) return;

    items.forEach(item => track.appendChild(item.cloneNode(true)));

    let x = 0;
    let setWidth = 0;
    let last = 0;

    function measure() {
        const w = items[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        setWidth = count * (w + gap);
    }

    function loop(t) {
        if (!setWidth) {
            measure();
            requestAnimationFrame(loop);
            return;
        }

        if (!last) last = t;
        let dt = (t - last) / 1000;
        last = t;
        if (dt > 0.1) dt = 0.1;

        x -= speed * dt;

        while (-x >= setWidth) x += setWidth;

        track.style.transform = `translateX(${x}px)`;
        requestAnimationFrame(loop);
    }

    measure();
    requestAnimationFrame(loop);

    window.addEventListener('resize', measure);
}

document.querySelectorAll('.project-carousel').forEach(el => initCarousel(el));