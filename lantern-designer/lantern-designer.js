(() => {
  const root = document.querySelector('#lantern'),
    q = (s) => root.querySelector(s),
    lamp = q('#lamp'),
    color = q('#color'),
    shape = q('#shape'),
    pattern = q('#pattern'),
    brightness = q('#brightness');
  let lit = true;
  function render() {
    const rgb = [1, 3, 5].map((i) => parseInt(color.value.slice(i, i + 2), 16)),
      level = Number(brightness.value),
      effective = lit ? level / 100 : 0;
    lamp.dataset.shape = shape.value;
    lamp.dataset.pattern = pattern.value;
    lamp.dataset.lit = String(lit);
    lamp.style.setProperty('--color', color.value);
    lamp.style.setProperty('--light', effective);
    lamp.style.setProperty('--glow', 'rgba(' + rgb.join(',') + ',' + effective * 0.8 + ')');
    lamp.setAttribute(
      'aria-label',
      shape.value +
        ' ' +
        color.value +
        ' lantern with ' +
        pattern.value +
        ' pattern, ' +
        (lit ? level + '% light' : 'light off')
    );
    q('#level').value = level + '%';
    q('#light-state').textContent = lit && level ? 'LIT' : 'UNLIT';
    q('#toggle').setAttribute('aria-pressed', String(lit));
    q('#toggle').textContent = lit ? 'Switch light off' : 'Switch light on';
    root
      .querySelectorAll('[data-color]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.color === color.value)));
    q('#summary').textContent =
      shape.value +
      ' / ' +
      color.value.toUpperCase() +
      ' / ' +
      pattern.value +
      ' / ' +
      (lit ? level + '% light' : 'light off');
    q('#speech').textContent =
      lit && level
        ? '“A ' + shape.value + ' lantern at ' + level + '% glow!”'
        : '“A quiet paper lantern, waiting for the light.”';
    root.dispatchEvent(
      new CustomEvent('yoru-lantern-change', {
        bubbles: true,
        detail: {
          shape: shape.value,
          color: color.value,
          pattern: pattern.value,
          brightness: level,
          lit,
          effectiveBrightness: effective * 100
        }
      })
    );
  }
  for (const el of [shape, pattern]) el.addEventListener('change', render);
  for (const el of [color, brightness]) el.addEventListener('input', render);
  root.querySelectorAll('[data-color]').forEach((b) =>
    b.addEventListener('click', () => {
      color.value = b.dataset.color;
      render();
    })
  );
  q('#toggle').addEventListener('click', () => {
    lit = !lit;
    render();
  });
  q('#reset').addEventListener('click', () => {
    shape.value = 'round';
    color.value = '#ef9665';
    pattern.value = 'ribs';
    brightness.value = 70;
    lit = true;
    render();
  });
  render();
})();
