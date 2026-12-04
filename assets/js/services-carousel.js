function initServicesTrack(track, { speed = 40, reverse = false } = {}) {
    const items = [...track.children];
    const count = items.length;
    if (!count) return;

    reverse = reverse || track.classList.contains('reverse');

    items.forEach(item => track.appendChild(item.cloneNode(true)));

    let x = 0;
    let setWidth = 0;
    let last = 0;

    function measure() {
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        setWidth = items.reduce(
            (sum, el, i) => sum + el.getBoundingClientRect().width + (i < count - 1 ? gap : 0),
            0
        );
        if (reverse && setWidth) x = -setWidth;
        else if (!reverse) x = 0;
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

        const delta = speed * dt;

        if (reverse) {
            x += delta;
            while (x >= 0) x -= setWidth;
        } else {
            x -= delta;
            while (-x >= setWidth) x += setWidth;
        }

        track.style.transform = `translateX(${x}px)`;
        requestAnimationFrame(loop);
    }

    measure();
    requestAnimationFrame(loop);

    window.addEventListener('resize', measure);
}

document.querySelectorAll('.services-carousel').forEach(root => {
    root.querySelectorAll(':scope > .carousel-list').forEach(track => initServicesTrack(track));
});