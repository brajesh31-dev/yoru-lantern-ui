(() => {
  const root = document.querySelector('#purse'),
    q = (s) => root.querySelector(s),
    items = [
      { name: 'Paper fan', cost: 4 },
      { name: 'Festival sweet', cost: 3 },
      { name: 'Mini lantern', cost: 8 },
      { name: 'Game token', cost: 5 },
      { name: 'Souvenir ribbon', cost: 2 }
    ],
    ledger = [];
  let budget = 30;
  const field = q('#budget');
  const buttons = items.map((x, i) => {
    const row = document.createElement('div'),
      copy = document.createElement('span'),
      b = document.createElement('b'),
      small = document.createElement('small'),
      button = document.createElement('button');
    row.className = 'item';
    b.textContent = x.name;
    small.textContent = x.cost + ' TOKENS';
    copy.append(b, small);
    button.type = 'button';
    button.textContent = 'Add choice';
    button.setAttribute('aria-label', 'Add ' + x.name);
    button.addEventListener('click', () => {
      if (x.cost > remaining()) return;
      ledger.push({ ...x });
      render('Added ' + x.name + ' (' + x.cost + ' tokens).');
    });
    row.append(copy, button);
    q('#items').append(row);
    return button;
  });
  const spent = () => ledger.reduce((sum, x) => sum + x.cost, 0),
    remaining = () => budget - spent();
  function render(message) {
    const rem = remaining();
    q('#remaining').value = rem + ' left';
    q('#spent').textContent = spent() + ' / ' + budget + ' USED';
    q('#coins').replaceChildren();
    for (let i = 0; i < rem; i++) {
      const e = document.createElement('span');
      e.className = 'coin';
      q('#coins').append(e);
    }
    buttons.forEach((b, i) => (b.disabled = items[i].cost > rem));
    q('#ledger').replaceChildren();
    ledger.forEach((x) => {
      let li = document.createElement('li'),
        name = document.createElement('span'),
        cost = document.createElement('small');
      li.className = 'entry';
      name.textContent = x.name;
      cost.textContent = '−' + x.cost;
      li.append(name, cost);
      q('#ledger').append(li);
    });
    q('#count').textContent = ledger.length + ' CHOICES';
    q('#undo').disabled = !ledger.length;
    q('#status').textContent = message || rem + ' fictional tokens remaining.';
    q('#speech').textContent = '“' + rem + ' tokens left for the evening.”';
    root.dispatchEvent(
      new CustomEvent('yoru-purse-change', {
        bubbles: true,
        detail: { budget, spent: spent(), remaining: rem, ledger: ledger.map((x) => ({ ...x })) }
      })
    );
  }
  field.addEventListener('input', () => {
    if (field.value === '' || !field.validity.valid || Number(field.value) < spent()) {
      q('#status').textContent =
        'Enter a whole budget 0–60, not below spent tokens. Last valid budget retained.';
      return;
    }
    budget = Number(field.value);
    render();
  });
  field.addEventListener('blur', () => {
    if (field.value === '' || !field.validity.valid || Number(field.value) < spent()) {
      field.value = budget;
      render();
    }
  });
  q('#undo').addEventListener('click', () => {
    if (!ledger.length) return;
    const x = ledger.pop();
    render('Reversed ' + x.name + ' (+ ' + x.cost + ' tokens).');
  });
  q('#reset').addEventListener('click', () => {
    budget = 30;
    field.value = 30;
    ledger.length = 0;
    render('Sample purse restored.');
  });
  render();
})();
