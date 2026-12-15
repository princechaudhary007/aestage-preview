(() => {
  const search = document.querySelector("#archive-search");
  const format = document.querySelector("#archive-format");
  const results = document.querySelector("[data-archive-results]");
  const empty = document.querySelector("[data-archive-empty]");
  const posts = [...document.querySelectorAll(".archive-post")];

  async function showArchiveIntro() {
    const navigation = performance.getEntriesByType('navigation')[0]?.type;
    if (location.hash.startsWith('#post-') || matchMedia('(prefers-reduced-motion: reduce)').matches ||
        navigation === 'back_forward') return;

    if (navigation === 'reload') {
      history.scrollRestoration = 'manual';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const intro = document.createElement('div');
    intro.className = 'orbit archive-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = '<div class="orbit-copy"><h1>Archive</h1></div>';
    const covers = posts.slice(0, 18);
    covers.forEach((post, i) => {
      const frame = document.createElement('span');
      frame.className = 'hero-frame';
      frame.style.setProperty('--start', `${75 + i * 100 / covers.length}%`);
      const image = new Image();
      image.src = post.querySelector('.archive-cover').src;
      frame.append(image);
      intro.append(frame);
    });
    document.body.append(intro);
    const images = [...intro.querySelectorAll('img')];
    await Promise.race([
      Promise.allSettled(images.map(image => image.decode())),
      new Promise(resolve => setTimeout(resolve, 1800))
    ]);
    intro.classList.add('ready');
    const frames = [...intro.querySelectorAll('.hero-frame')];
    await frames[0].getAnimations()[0]?.finished;
    const targets = covers.map(post => post.querySelector('.archive-cover').getBoundingClientRect());
    const origins = frames.map(frame => frame.getBoundingClientRect());
    intro.classList.add('landing');
    const drops = frames.map((frame, i) => {
      const from = origins[i];
      const to = targets[i];
      const x = to.left + to.width / 2 - from.left - from.width / 2;
      const y = to.top + to.height / 2 - from.top - from.height / 2;
      return frame.animate({
        transform: `translate(${x}px, ${y}px) rotate(0deg)`,
        width: `${to.width}px`, height: `${to.height}px`
      }, { duration: 900, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' }).finished;
    });
    await Promise.allSettled(drops);
    intro.remove();
    if (navigation === 'reload') history.scrollRestoration = 'auto';
  }

  function filterArchive() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const post of posts) {
      const matches = terms.every(term => post.dataset.search.includes(term))
        && (!format.value || format.value === post.dataset.format);
      post.hidden = !matches;
      if (matches) count += 1;
    }
    results.textContent = `${count} ${count === 1 ? "post" : "posts"}`;
    empty.hidden = count > 0;
  }

  function openLinkedPost() {
    const post = document.getElementById(location.hash.slice(1));
    if (!post?.matches(".archive-post")) return;
    if (post.hidden) {
      search.value = "";
      format.value = "";
      filterArchive();
    }
    post.open = true;
    post.scrollIntoView({ block: "start", behavior: "instant" });
  }

  document.querySelector("[data-archive-filters]").hidden = false;
  search.addEventListener("input", filterArchive);
  format.addEventListener("change", filterArchive);
  window.addEventListener("hashchange", openLinkedPost);
  filterArchive();
  openLinkedPost();
  showArchiveIntro();
})();
