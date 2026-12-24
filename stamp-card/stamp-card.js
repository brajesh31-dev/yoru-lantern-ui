(() => {
  const root = document.querySelector('#stamps'),
    q = (s) => root.querySelector(s),
    icons = [
      ['Lantern', 'lantern'],
      ['Moon', 'moon'],
      ['Flower', 'flower'],
      ['Fan', 'fan'],
      ['Cloud', 'cloud'],
      ['Ribbon', 'ribbon']
    ],
    inks = { coral: '#ac503e', indigo: '#354765', jade: '#427568' },
    selected = new Set([0, 2]),
    ns = 'http://www.w3.org/2000/svg';
  const buttons = icons.map(([name], i) => {
    const b = document.createElement('button'),
      mark = document.createElement('span');
    b.type = 'button';
    b.className = 'stamp-button';
    b.setAttribute('aria-label', 'Toggle ' + name + ' stamp');
    mark.textContent = '◉';
    mark.setAttribute('aria-hidden', 'true');
    b.append(mark, document.createTextNode(name));
    b.addEventListener('click', () => {
      selected.has(i) ? selected.delete(i) : selected.add(i);
      render();
    });
    q('#stamp-buttons').append(b);
    return b;
  });
  const svg = (tag, attrs, text) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (text !== undefined) el.textContent = text;
    return el;
  };
  function render() {
    const title = q('#title').value.trim() || 'A festival memory',
      color = inks[q('#ink').value];
    q('#card-heading').textContent = title;
    const heading = q('#card-heading');
    heading.removeAttribute('textLength');
    heading.removeAttribute('lengthAdjust');
    if (heading.getComputedTextLength() > 700) {
      heading.setAttribute('textLength', '700');
      heading.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
    q('#card-stamps').replaceChildren();
    icons.forEach(([name, id], i) => {
      const x = 160 + (i % 3) * 240,
        y = 205 + Math.floor(i / 3) * 170,
        on = selected.has(i),
        g = svg('g', {
          'data-stamp': id,
          'data-active': String(on),
          transform: 'translate(' + x + ' ' + y + ')'
        });
      g.append(
        svg('circle', {
          r: 65,
          fill: on ? '#f7ddae' : 'none',
          stroke: on ? color : '#c9b18c',
          'stroke-width': on ? 4 : 2,
          'stroke-dasharray': on ? 'none' : '5 5'
        })
      );
      if (on)
        g.append(
          svg('use', {
            href: '#' + id + '-icon',
            x: -31,
            y: -31,
            width: 62,
            height: 62,
            fill: 'none',
            stroke: color,
            'stroke-width': 3,
            'stroke-linejoin': 'round',
            'stroke-linecap': 'round'
          })
        );
      g.append(
        svg(
          'text',
          {
            x: 0,
            y: 82,
            'text-anchor': 'middle',
            'font-family': 'Georgia,serif',
            'font-size': 19,
            'font-weight': 'bold',
            fill: on ? color : '#9f8969'
          },
          name
        )
      );
      q('#card-stamps').append(g);
      buttons[i].setAttribute('aria-pressed', String(on));
    });
    q('#card-count').textContent = selected.size + ' / 6 DECORATIVE STAMPS COLLECTED';
    q('#card-desc').textContent =
      'Decorative fictional souvenir: ' +
      title +
      '. Selected stamps: ' +
      icons
        .filter((_, i) => selected.has(i))
        .map((x) => x[0])
        .join(', ') +
      '.';
    q('#count').textContent = selected.size + ' / 6 STAMPS';
    q('#speech').textContent = '“' + selected.size + ' little memories pressed into paper.”';
    q('#status').textContent = 'Vector proof ready.';
    root.dispatchEvent(
      new CustomEvent('yoru-stamp-change', {
        bubbles: true,
        detail: {
          title,
          ink: q('#ink').value,
          stamps: icons.filter((_, i) => selected.has(i)).map((x) => x[1])
        }
      })
    );
  }
  q('#title').addEventListener('input', render);
  q('#ink').addEventListener('change', render);
  q('#form').addEventListener('submit', (e) => e.preventDefault());
  q('#reset').addEventListener('click', () => {
    selected.clear();
    [0, 2].forEach((i) => selected.add(i));
    q('#title').value = 'A night under lanterns';
    q('#ink').value = 'coral';
    render();
  });
  q('#save').addEventListener('click', () => {
    const card = q('#card').cloneNode(true),
      svgText = new XMLSerializer().serializeToString(card);
    const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'yoru-festival-memory.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    q('#status').textContent = 'Decorative memory card downloaded.';
  });
  render();
})();
