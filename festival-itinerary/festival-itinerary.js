(() => {
  const root = document.querySelector('#parade'),
    q = (s) => root.querySelector(s),
    events = [
      ['Lantern craft', 0, 35],
      ['Folk music', 20, 65],
      ['Story circle', 45, 80],
      ['Dance stage', 80, 120],
      ['Lantern walk', 105, 145],
      ['Closing bells', 155, 180]
    ],
    chosen = new Set([0, 3, 5]);
  const fmt = (m) =>
    String(18 + Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const controls = events.map((e, i) => {
    const label = document.createElement('label'),
      box = document.createElement('input'),
      copy = document.createElement('span'),
      time = document.createElement('small');
    label.className = 'event';
    box.type = 'checkbox';
    box.setAttribute('aria-label', e[0]);
    copy.textContent = e[0];
    time.textContent = fmt(e[1]) + '–' + fmt(e[2]);
    copy.append(time);
    label.append(box, copy);
    box.addEventListener('change', () => {
      box.checked ? chosen.add(i) : chosen.delete(i);
      render();
    });
    q('#events').append(label);
    return { label, box };
  });
  function render() {
    const ids = [...chosen].sort((a, b) => events[a][1] - events[b][1]),
      pairs = [],
      clash = new Set();
    for (let i = 0; i < ids.length; i++)
      for (let j = i + 1; j < ids.length; j++) {
        const a = events[ids[i]],
          b = events[ids[j]],
          overlap = Math.min(a[2], b[2]) - Math.max(a[1], b[1]);
        if (overlap > 0) {
          pairs.push({ a: a[0], b: b[0], minutes: overlap });
          clash.add(ids[i]);
          clash.add(ids[j]);
        }
      }
    controls.forEach(({ label, box }, i) => {
      box.checked = chosen.has(i);
      label.dataset.selected = String(box.checked);
      label.dataset.conflict = String(clash.has(i));
    });
    q('#lanes').replaceChildren();
    let sum = 0,
      unique = 0,
      lastEnd = -1;
    for (const id of ids) {
      const e = events[id];
      sum += e[2] - e[1];
      unique += Math.max(0, e[2] - Math.max(lastEnd, e[1]));
      lastEnd = Math.max(lastEnd, e[2]);
      const lane = document.createElement('div'),
        label = document.createElement('label'),
        track = document.createElement('div'),
        bar = document.createElement('div'),
        time = document.createElement('small');
      lane.className = 'lane';
      lane.dataset.conflict = String(clash.has(id));
      label.textContent = e[0];
      track.className = 'track';
      bar.className = 'bar';
      bar.style.left = (e[1] / 180) * 100 + '%';
      bar.style.width = ((e[2] - e[1]) / 180) * 100 + '%';
      time.textContent = fmt(e[1]) + '–' + fmt(e[2]);
      track.append(bar);
      lane.append(label, track, time);
      q('#lanes').append(lane);
    }
    q('#count').textContent = ids.length + ' / ' + events.length + ' PICKED';
    q('#sum').value = sum + ' min';
    q('#unique').value = unique + ' min';
    q('#conflict-list').replaceChildren();
    pairs.forEach((p) => {
      let li = document.createElement('li');
      li.textContent = p.a + ' + ' + p.b + ': ' + p.minutes + ' min overlap';
      q('#conflict-list').append(li);
    });
    q('#status').textContent = pairs.length
      ? pairs.length +
        ' overlapping ' +
        (pairs.length === 1 ? 'pair' : 'pairs') +
        '. Review your choices.'
      : ids.length
        ? 'No time overlaps in the selected program.'
        : 'No events selected.';
    q('#speech').textContent = pairs.length
      ? '“Some events overlap. Let’s leave room to choose.”'
      : '“' + unique + ' minutes on the program. A little room to wander.”';
    root.dispatchEvent(
      new CustomEvent('yoru-itinerary-change', {
        bubbles: true,
        detail: {
          selected: ids.map((i) => ({
            name: events[i][0],
            start: fmt(events[i][1]),
            end: fmt(events[i][2])
          })),
          overlaps: pairs,
          selectedMinutes: sum,
          uniqueMinutes: unique
        }
      })
    );
  }
  q('#reset').addEventListener('click', () => {
    chosen.clear();
    [0, 3, 5].forEach((i) => chosen.add(i));
    render();
  });
  q('#clear').addEventListener('click', () => {
    chosen.clear();
    render();
  });
  render();
})();
