const spreads = document.querySelectorAll('.spread');
const controls = document.querySelector('.controls');
const titles = ['Pastels <em>&amp;</em> denim', 'Bootcut denim', 'Camo sets'];
let current = 0;
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => {
    spreads[current].hidden = true;
    current = (current + (i ? 1 : -1) + spreads.length) % spreads.length;
    spreads[current].hidden = false;
    document.querySelector('.hero h2').innerHTML = titles[current];
    controls.querySelector('.counter').textContent = `0${current + 1} / 0${spreads.length}`;
  };
});

const filters = document.querySelector('.filters');
filters.hidden = false;
for (const button of filters.children) {
  button.onclick = () => {
    for (const option of filters.children) option.setAttribute('aria-pressed', option === button);
    const category = button.dataset.filter;
    for (const product of document.querySelectorAll('.product')) {
      product.hidden = category !== 'all' && product.dataset.category !== category;
    }
  };
}

// Magic UI Marquee: repeat a decorative strip, never duplicate interactive links.
const marquee = document.querySelector('.marquee');
const pause = document.querySelector('.pause');
marquee.append(marquee.firstElementChild.cloneNode(true));
pause.hidden = false;
pause.onclick = () => {
  pause.textContent = marquee.classList.toggle('paused') ? 'Play images' : 'Pause images';
};

const caption = document.querySelector('.orbit-copy p');
const intro = caption.textContent;
const film = document.querySelector('.hero-frame video');
function previewRelease() {
  const frame = document.querySelector('.hero-frame:hover') || document.querySelector('.hero-frame:focus-visible');
  caption.textContent = frame?.ariaLabel || intro;
  if (frame === film.parentElement && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    film.play().catch(() => {});
  } else {
    film.pause();
  }
}
for (const frame of document.querySelectorAll('.hero-frame')) {
  for (const event of ['mouseenter', 'mouseleave', 'focus', 'blur']) {
    frame.addEventListener(event, previewRelease);
  }
}

const orbitToggle = document.querySelector('.orbit-toggle');
orbitToggle.hidden = false;
orbitToggle.onclick = () => {
  const paused = orbitToggle.closest('.orbit').classList.toggle('paused');
  orbitToggle.textContent = paused ? 'Resume rotation' : 'Pause rotation';
};
