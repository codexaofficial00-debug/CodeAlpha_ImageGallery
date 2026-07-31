(function () {
  // ---- Edit this list to swap in your own photos ----
  // file: image URL (or a local filename like 'img1.jpg' if you add your own)
  // title: caption shown on hover / in the lightbox
  // category: used by the filter pills above the gallery
  const IMG = (query, w, h) =>
    'https://www.sourcesplash.com/i/random?q=' + encodeURIComponent(query) + '&w=' + w + '&h=' + h;

  const PHOTOS = [
    { file: IMG('misty forest path', 700, 900),       title: 'Where the Path Disappears', category: 'Forest'   },
    { file: IMG('mountain peak sunrise', 700, 560),    title: 'First Light on the Ridge',  category: 'Mountain' },
    { file: IMG('forest waterfall', 700, 860),         title: 'Undercut',                  category: 'Forest'   },
    { file: IMG('ocean coast cliff', 700, 620),        title: 'Where Land Gives Way',       category: 'Ocean'    },
    { file: IMG('desert sand dunes', 700, 780),        title: 'Dune Line at Dusk',          category: 'Desert'   },
    { file: IMG('deer wildlife forest', 700, 660),     title: 'Held Still',                 category: 'Wildlife' },
    { file: IMG('autumn forest canopy', 700, 900),     title: 'Canopy, October',            category: 'Forest'   },
    { file: IMG('mountain lake reflection', 700, 580), title: 'Mirror Water',               category: 'Mountain' },
    { file: IMG('ocean wave close up', 700, 860),      title: 'Break',                      category: 'Ocean'    },
    { file: IMG('canyon desert rock formation', 700, 700), title: 'Carved Over Time',       category: 'Desert'   }
  ];

  const galleryEl = document.getElementById('gallery');
  const filtersEl = document.getElementById('filters');
  const rollCountEl = document.getElementById('rollCount');

  const lightbox = document.getElementById('lightbox');
  const stageImg = document.getElementById('stageImg');
  const captionTitle = document.getElementById('captionTitle');
  const captionCat = document.getElementById('captionCat');
  const counterEl = document.getElementById('lightboxCounter');
  const filmstripEl = document.getElementById('filmstrip');

  let activeCategory = 'All';
  let currentIndex = 0;

  const categories = ['All', ...Array.from(new Set(PHOTOS.map(p => p.category)))];

  function pad(n) { return String(n).padStart(2, '0'); }

  // ---------- build filter pills ----------
  function renderFilters() {
    filtersEl.innerHTML = '';
    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (cat === activeCategory ? ' active' : '');
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', cat === activeCategory);
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderFilters();
        applyFilter();
      });
      filtersEl.appendChild(btn);
    });
  }

  // ---------- build gallery tiles ----------
  function renderGallery() {
    galleryEl.innerHTML = '';
    PHOTOS.forEach((photo, i) => {
      const tile = document.createElement('figure');
      tile.className = 'tile';
      tile.dataset.category = photo.category;
      tile.style.animationDelay = (i * 0.05) + 's';
      tile.setAttribute('tabindex', '0');
      tile.setAttribute('role', 'button');
      tile.setAttribute('aria-label', 'Open ' + photo.title + ' in lightbox');

      tile.innerHTML =
        '<span class="tile-frame-no frame-label">No. ' + pad(i + 1) + '</span>' +
        '<img src="' + photo.file + '" alt="' + photo.title + '" loading="lazy">' +
        '<figcaption class="tile-overlay">' +
          '<p class="tile-cat">' + photo.category + '</p>' +
          '<p class="tile-title">' + photo.title + '</p>' +
        '</figcaption>';

      tile.addEventListener('click', () => openLightbox(i));
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
      });

      galleryEl.appendChild(tile);
    });
    rollCountEl.textContent = pad(PHOTOS.length) + ' frames';
  }

  function applyFilter() {
    const tiles = galleryEl.querySelectorAll('.tile');
    tiles.forEach(tile => {
      const match = activeCategory === 'All' || tile.dataset.category === activeCategory;
      tile.classList.toggle('is-hidden', !match);
    });
  }

  // ---------- filmstrip ----------
  function renderFilmstrip() {
    filmstripEl.innerHTML = '';
    PHOTOS.forEach((photo, i) => {
      const btn = document.createElement('button');
      btn.className = 'thumb' + (i === currentIndex ? ' active' : '');
      btn.innerHTML = '<img src="' + photo.file + '" alt="' + photo.title + ' thumbnail">';
      btn.addEventListener('click', () => showFrame(i));
      filmstripEl.appendChild(btn);
    });
  }

  function updateFilmstripActive() {
    const thumbs = filmstripEl.querySelectorAll('.thumb');
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
    const activeThumb = thumbs[currentIndex];
    if (activeThumb) activeThumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  // ---------- lightbox ----------
  function openLightbox(index) {
    currentIndex = index;
    renderFilmstrip();
    showFrame(index, true);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showFrame(index, skipFade) {
    currentIndex = (index + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[currentIndex];

    stageImg.classList.remove('show');
    const doSwap = () => {
      stageImg.src = photo.file;
      stageImg.alt = photo.title;
      captionTitle.textContent = photo.title;
      captionCat.textContent = photo.category;
      counterEl.textContent = pad(currentIndex + 1) + ' / ' + pad(PHOTOS.length);
      requestAnimationFrame(() => stageImg.classList.add('show'));
      updateFilmstripActive();
    };
    if (skipFade) doSwap(); else setTimeout(doSwap, 120);
  }

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('prevBtn').addEventListener('click', () => showFrame(currentIndex - 1));
  document.getElementById('nextBtn').addEventListener('click', () => showFrame(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showFrame(currentIndex - 1);
    else if (e.key === 'ArrowRight') showFrame(currentIndex + 1);
  });

  renderFilters();
  renderGallery();
  applyFilter();
})();
