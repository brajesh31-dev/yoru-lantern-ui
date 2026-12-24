(() => {
  const root = document.querySelector('#wishes'),
    q = (s) => root.querySelector(s),
    tags = [
      { id: 1, note: 'More evenings under the lanterns.', tint: 'coral' },
      { id: 2, note: 'A little courage for tomorrow.', tint: 'gold' }
    ],
    removed = [];
  let next = 3,
    editing = null;
  const field = q('#note'),
    tint = q('#tint');
  function formReset() {
    editing = null;
    field.value = '';
    tint.value = 'coral';
    q('#cancel').hidden = true;
    q('#submit').textContent = 'Tie a tag';
    q('#length').textContent = '0 / 140 characters';
    q('#submit').disabled = tags.length >= 12;
  }
  function render(message) {
    q('#tags').replaceChildren();
    tags.forEach((t) => {
      const e = document.createElement('article'),
        text = document.createElement('p'),
        num = document.createElement('small'),
        actions = document.createElement('div'),
        edit = document.createElement('button'),
        remove = document.createElement('button');
      e.className = 'tag';
      e.dataset.tint = t.tint;
      e.setAttribute('role', 'listitem');
      text.textContent = t.note;
      num.textContent = 'TAG ' + String(t.id).padStart(2, '0');
      actions.className = 'tag-actions';
      edit.type = remove.type = 'button';
      edit.textContent = 'Edit';
      edit.setAttribute('aria-label', 'Edit tag ' + t.id);
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove tag ' + t.id);
      edit.addEventListener('click', () => {
        editing = t.id;
        field.value = t.note;
        tint.value = t.tint;
        q('#length').textContent = t.note.length + ' / 140 characters';
        q('#submit').textContent = 'Save tag';
        q('#submit').disabled = false;
        q('#cancel').hidden = false;
        field.focus();
      });
      remove.addEventListener('click', () => {
        const i = tags.findIndex((x) => x.id === t.id);
        removed.push({ index: i, tag: tags[i] });
        tags.splice(i, 1);
        if (editing === t.id) formReset();
        render('Removed one tag.');
        q('#undo').focus();
      });
      actions.append(edit, remove);
      e.append(text, num, actions);
      q('#tags').append(e);
    });
    q('#count').textContent = tags.length + ' / 12 TAGS';
    q('#export').disabled = !tags.length;
    q('#undo').disabled = !removed.length || tags.length >= 12;
    q('#submit').disabled = editing === null && tags.length >= 12;
    q('#status').textContent = message || tags.length + ' local tags on the arch.';
    q('#speech').textContent = tags.length
      ? '“' + tags.length + ' little wishes on the arch.”'
      : '“Let the evening hold a little wish.”';
    root.dispatchEvent(
      new CustomEvent('yoru-wishes-change', {
        bubbles: true,
        detail: { tags: tags.map((t) => ({ ...t })), capacity: 12 }
      })
    );
  }
  field.addEventListener('input', () => {
    q('#length').textContent = field.value.length + ' / 140 characters';
    q('#form-status').textContent = '';
  });
  q('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    let note = field.value.trim();
    if (!note) {
      q('#form-status').textContent = 'Write a non-empty note first.';
      return;
    }
    if (editing !== null) {
      const t = tags.find((x) => x.id === editing);
      if (t) {
        t.note = note;
        t.tint = tint.value;
        render('Tag updated.');
      }
    } else {
      if (tags.length >= 12) return;
      tags.push({ id: next++, note, tint: tint.value });
      render('New tag tied.');
    }
    formReset();
    q('#form-status').textContent = 'Saved in this session.';
    field.focus();
  });
  q('#cancel').addEventListener('click', () => {
    formReset();
    field.focus();
  });
  q('#undo').addEventListener('click', () => {
    if (!removed.length || tags.length >= 12) return;
    const r = removed.pop();
    tags.splice(Math.min(r.index, tags.length), 0, r.tag);
    render('Restored one tag.');
  });
  q('#export').addEventListener('click', () => {
    if (!tags.length) return;
    const text =
      tags
        .map((t) => 'TAG ' + String(t.id).padStart(2, '0') + ' (' + t.tint + ')\n' + t.note)
        .join('\n\n') + '\n';
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })),
      a = document.createElement('a');
    a.href = url;
    a.download = 'yoru-wish-tags.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    q('#status').textContent = 'Local notes downloaded.';
  });
  render();
})();
