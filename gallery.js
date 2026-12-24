(() => {
  const chapters = [
    [
      'lantern-designer',
      'Paper Glow',
      'Lantern craft',
      'Shape and tint a physical paper lantern; change its pattern and glow.',
      'lantern-artisan.webp'
    ],
    [
      'stall-queue',
      'Stall Tickets',
      'Festival queue',
      'Issue, serve and undo real ordered stall tickets.',
      'festival-stallkeeper.webp'
    ],
    [
      'festival-itinerary',
      'Night Parade',
      'Fictional itinerary',
      'Plan festival events and calculate exact schedule overlaps.',
      'program-visitor.webp'
    ],
    [
      'token-budget',
      'Festival Purse',
      'Token budget',
      'Spend and restore fictional festival tokens with a visible balance.',
      'token-visitor.webp'
    ],
    [
      'wish-tags',
      'Wish Ribbons',
      'Paper notes',
      'Write, edit, remove and export your own wish ribbons.',
      'wish-tag-visitor.webp'
    ],
    [
      'stamp-card',
      'Moon Stamps',
      'Vector souvenir',
      'Collect six decorative stamp motifs, customize the title and download SVG.',
      'festival-stamp-keeper.webp'
    ]
  ];
  const q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    observer = null;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    c.dataset.active = String(ch[0] === active);
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original ' + ch[1] + ' manga chapter illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try chapter';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.setAttribute('aria-pressed', String(ch[0] === active));
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    nodes.forEach(({ ch, c }) => {
      const match = ch.slice(0, 4).join(' ').toLowerCase().includes(term);
      c.hidden = !match;
      c.style.display = match ? '' : 'none';
      if (match) count++;
    });
    q('#count').textContent =
      count + ' ' + (count === 1 ? 'chapter' : 'chapters') + (term ? ' found' : '');
  });
  function fit() {
    try {
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const main = doc.querySelector('main');
      const h = Math.max(
        450,
        Math.ceil(main ? main.getBoundingClientRect().height : doc.body.scrollHeight)
      );
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2) iframe.style.height = h + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const main = doc.querySelector('main');
      if (main) main.style.minHeight = '0';
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(main || doc.body);
      doc.querySelectorAll('img').forEach((img) => img.addEventListener('load', fit));
    } catch {}
  });
  window.addEventListener('resize', fit);
})();
