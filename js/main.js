(() => {
  // Text in the current language. js/i18n.js provides it; the second value is
  // the English fallback.
  const t = (key, fallback) => (window.I18N ? window.I18N.t(key, fallback) : fallback);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Images: if the file in assets/img/ is missing, try the picture from the
  // old Wix site (data-fallback). If that fails too, remove the <img> so the
  // coloured block behind it shows instead.
  document.querySelectorAll('.shot img').forEach((img) => {
    const fallback = img.dataset.fallback;

    const failed = () => {
      if (fallback && !img.dataset.triedFallback) {
        img.dataset.triedFallback = '1';
        img.src = fallback;
      } else {
        img.remove();
      }
    };

    img.addEventListener('error', failed);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) failed();
  });

  // Videos: a click plays the YouTube video right on the page. YouTube refuses
  // to play (error 153) when the page has no web address, for example when
  // index.html is opened by double-clicking it. In that case, and whenever a
  // modifier key is held, the link opens YouTube instead.
  const canEmbed = location.protocol === 'http:' || location.protocol === 'https:';
  const videoBoxes = [...document.querySelectorAll('.video')];
  const videoTitle = (box) => t(box.dataset.titleKey, box.dataset.title || 'Video');

  videoBoxes.forEach((box) => {
    const link = box.querySelector('.video__link');
    if (!link) return;

    link.addEventListener('click', (event) => {
      if (!canEmbed) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.video)}?autoplay=1&rel=0`;
      iframe.title = videoTitle(box);
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';

      box.classList.add('is-playing');
      link.replaceWith(iframe);
      iframe.focus();
    });
  });

  const labelVideos = () => {
    videoBoxes.forEach((box) => {
      const link = box.querySelector('.video__link');
      if (!link) return;
      const label = t('video.aria', "Play {title} (opens YouTube if it can't play here)");
      link.setAttribute('aria-label', label.replace('{title}', videoTitle(box)));
    });
  };

  // Header: scroll progress bar, and the menu arrow that marks the current
  // page (on the home page it moves to "Contact" when you reach that section).
  const header = document.querySelector('.top');
  const navLinks = [...document.querySelectorAll('.top__nav a')];
  const pageLink = navLinks.find((a) => a.getAttribute('aria-current') === 'page');
  const contactLink = navLinks.find((a) => /#contact$/.test(a.getAttribute('href')));
  const contactSection = document.getElementById('contact');

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    header.style.setProperty('--p', progress.toFixed(4));

    if (contactSection && contactLink && pageLink) {
      const top = contactSection.getBoundingClientRect().top;
      const inContact = max - window.scrollY < 4 || top < window.innerHeight * 0.5;
      if (inContact) {
        pageLink.removeAttribute('aria-current');
        contactLink.setAttribute('aria-current', 'location');
      } else {
        contactLink.removeAttribute('aria-current');
        pageLink.setAttribute('aria-current', 'page');
      }
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  // "See more" on a project card: the details open downwards (the animation
  // is in the CSS) and everything below the card is pushed down.
  const cardButtons = [...document.querySelectorAll('.tile .toggle')];
  const cardLabel = (button) =>
    button.closest('.tile').classList.contains('is-open')
      ? t('ui.seeLess', 'See less')
      : t('ui.seeMore', 'See more');

  cardButtons.forEach((button) => {
    const tile = button.closest('.tile');

    button.addEventListener('click', () => {
      const open = !tile.classList.contains('is-open');
      tile.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.textContent = cardLabel(button);

      // When it has finished opening, scroll so that the whole card is in view.
      if (open) {
        const reveal = () => tile.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        if (reduceMotion.matches) reveal();
        else setTimeout(reveal, 420);
      }
    });
  });

  // Project list: engine filter and "Show more projects".
  const list = document.getElementById('project-list');
  const chips = [...document.querySelectorAll('.chip[data-filter]')];
  const tiles = [...document.querySelectorAll('.tile')];
  const toggle = document.getElementById('show-more');
  const toggleWrap = document.getElementById('show-more-wrap');
  const status = document.getElementById('filter-status');
  const state = { filter: 'all', expanded: false };

  const isExtra = (tile) => tile.hasAttribute('data-extra');
  const matches = (tile) => state.filter === 'all' || tile.dataset.engine === state.filter;
  const available = (filter) =>
    filter === 'all' ||
    tiles.some((tile) => tile.dataset.engine === filter && (state.expanded || !isExtra(tile)));

  const showMoreLabel = () =>
    state.expanded ? t('ui.showFewer', 'Show fewer projects') : t('ui.showMore', 'Show more projects');

  function render(announce) {
    // A filter with nothing to show (for example after "Show fewer") resets to All.
    if (!available(state.filter)) state.filter = 'all';
    list.dataset.filter = state.filter;

    let shown = 0;
    tiles.forEach((tile) => {
      const visible = matches(tile) && (state.expanded || !isExtra(tile));
      tile.hidden = !visible;
      if (visible) shown += 1;
    });

    chips.forEach((chip) => {
      chip.hidden = !available(chip.dataset.filter);
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === state.filter));
    });

    if (toggle && toggleWrap) {
      toggleWrap.hidden = !tiles.some((tile) => isExtra(tile) && matches(tile));
      toggle.setAttribute('aria-expanded', String(state.expanded));
      toggle.textContent = showMoreLabel();
    }

    if (announce && status) {
      status.textContent = shown === 1
        ? t('ui.showing.one', 'Showing 1 project')
        : t('ui.showing.many', 'Showing {n} projects').replace('{n}', String(shown));
    }
  }

  if (list) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.filter = chip.dataset.filter;
        render(true);
      });
    });

    if (toggle) {
      toggle.addEventListener('click', () => {
        state.expanded = !state.expanded;
        render(true);
      });
    }

    render(false);
  }

  // Texts that are set by this script change with the language.
  const refreshLabels = () => {
    cardButtons.forEach((button) => { button.textContent = cardLabel(button); });
    if (toggle) toggle.textContent = showMoreLabel();
    labelVideos();
  };
  document.addEventListener('i18n:change', refreshLabels);
  refreshLabels();

  // Footer year.
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
