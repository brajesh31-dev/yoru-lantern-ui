(() => {
  const root = document.querySelector('#stall'),
    q = (s) => root.querySelector(s),
    capacity = 6;
  let waiting = [1, 2, 3],
    served = [],
    next = 4;
  const label = (n) => String(n).padStart(3, '0');
  function render(message) {
    q('#queue').replaceChildren();
    for (let i = 0; i < capacity; i++) {
      const el = document.createElement('div'),
        pos = document.createElement('span'),
        n = document.createElement('b'),
        hint = document.createElement('small'),
        id = waiting[i];
      el.className = 'ticket';
      el.dataset.filled = String(id !== undefined);
      el.setAttribute('role', 'listitem');
      pos.textContent = id === undefined ? 'EMPTY' : i === 0 ? 'NEXT' : 'WAITING';
      n.textContent = id === undefined ? '·' : label(id);
      hint.textContent = id === undefined ? 'AVAILABLE' : 'POS ' + (i + 1);
      el.append(pos, n, hint);
      q('#queue').append(el);
    }
    q('#last').value = served.length ? label(served.at(-1)) : '—';
    q('#served').textContent = served.length + ' TICKETS SERVED';
    q('#waiting').textContent = waiting.length + ' / ' + capacity + ' WAITING';
    q('#issue').disabled = waiting.length >= capacity;
    q('#serve').disabled = !waiting.length;
    q('#undo').disabled = !served.length || waiting.length >= capacity;
    q('#status').textContent =
      message || waiting.length + ' waiting. ' + (capacity - waiting.length) + ' spaces available.';
    q('#speech').textContent = waiting.length
      ? '“Ticket ' + label(waiting[0]) + ', you’re next!”'
      : '“The counter is clear for now.”';
    root.dispatchEvent(
      new CustomEvent('yoru-queue-change', {
        bubbles: true,
        detail: { waiting: [...waiting], served: [...served], nextTicket: next, capacity }
      })
    );
  }
  q('#issue').addEventListener('click', () => {
    if (waiting.length >= capacity) return;
    const id = next++;
    waiting.push(id);
    render('Issued ticket ' + label(id) + '.');
  });
  q('#serve').addEventListener('click', () => {
    if (!waiting.length) return;
    const id = waiting.shift();
    served.push(id);
    render('Served ticket ' + label(id) + '.');
  });
  q('#undo').addEventListener('click', () => {
    if (!served.length || waiting.length >= capacity) return;
    const id = served.pop();
    waiting.unshift(id);
    render('Returned ticket ' + label(id) + ' to the front.');
  });
  q('#reset').addEventListener('click', () => {
    waiting = [1, 2, 3];
    served = [];
    next = 4;
    render('Sample queue restored.');
  });
  render();
})();
