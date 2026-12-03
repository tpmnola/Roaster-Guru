'use strict';
(() => {
  const key = 'roaster-guru-web:bookmarks:v1';
  const articles = window.ROASTER_ARTICLES;
  const list = document.querySelector('#articles');
  const error = document.querySelector('#error');
  let saved = [];
  let category = 'All';
  let savedOnly = false;
  let storageOK = true;
  function showError(message) {
    error.textContent = message;
    error.hidden = !message;
  }
  try {
    const raw = localStorage.getItem(key);
    const value = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(value) || value.some(id => typeof id !== 'string')) throw new Error('Invalid bookmark data');
    saved = value;
  } catch {
    storageOK = false;
    showError('Bookmarks could not be loaded. Existing data has not been overwritten. Browsing and search still work. Reopen this website when storage is available.');
  }
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function toggle(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      saved = next;
      showError('');
      render(id);
    } catch {
      showError('Bookmark change was not saved. Check browser storage and try again.');
    }
  }
  function render(focusId) {
    const term = document.querySelector('#search').value.trim().toLowerCase();
    const visible = articles.filter(article =>
      (category === 'All' || article.category === category) &&
      (!savedOnly || saved.includes(article.id)) &&
      `${article.title} ${article.summary} ${article.source}`.toLowerCase().includes(term)
    ).sort((a,b) => b.date.localeCompare(a.date));
    list.replaceChildren();
    document.querySelector('#count').textContent = `${visible.length} articles`;
    document.querySelector('#empty').hidden = visible.length !== 0;
    for (const article of visible) {
      const card = element('article', 'card');
      card.dataset.id = article.id;
      card.append(element('p', 'tag', article.category.toUpperCase()),
        element('h2', '', article.title),
        element('p', 'meta', `${article.source} · Published ${article.date}`),
        element('p', 'summary', article.summary));
      const actions = element('div', 'actions');
      const link = element('a', '', 'Read source ↗');
      const url = new URL(article.url);
      if (url.protocol === 'https:') link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `Read source: ${article.title} (opens a new tab)`);
      const bookmarked = saved.includes(article.id);
      const button = element('button', '', bookmarked ? '★ Saved' : '☆ Save');
      button.type = 'button';
      button.dataset.save = article.id;
      button.setAttribute('aria-pressed', String(bookmarked));
      button.setAttribute('aria-label', `${bookmarked ? 'Unsave' : 'Save'}: ${article.title}`);
      button.disabled = !storageOK;
      button.addEventListener('click', () => toggle(article.id));
      actions.append(link, button);
      card.append(actions);
      list.append(card);
    }
    if (focusId) {
      const button = Array.from(list.querySelectorAll('button')).find(node => node.dataset.save === focusId);
      (button || document.querySelector('#saved')).focus({preventScroll:true});
    }
  }
  document.querySelector('#search').addEventListener('input', () => render());
  document.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => {
      category = button.dataset.category;
      document.querySelectorAll('[data-category]').forEach(node => node.setAttribute('aria-pressed', String(node === button)));
      render();
    });
  });
  for (const id of ['news', 'saved']) {
    document.getElementById(id).addEventListener('click', () => {
      savedOnly = id === 'saved';
      document.querySelector('#news').setAttribute('aria-pressed', String(!savedOnly));
      document.querySelector('#saved').setAttribute('aria-pressed', String(savedOnly));
      render();
    });
  }
  function connectionStatus() {
    document.querySelector('#offline-status').textContent = navigator.onLine
      ? 'Internet is needed to open source websites.'
      : 'You are offline. Cached articles and bookmarks still work; source websites need internet.';
  }
  window.addEventListener('online', connectionStatus);
  window.addEventListener('offline', connectionStatus);
  connectionStatus();
  render();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
      if (navigator.onLine) document.querySelector('#offline-status').textContent =
        'App saved for offline use. Source websites still need internet.';
    }).catch(() => {
      document.querySelector('#offline-status').textContent =
        'Offline setup is unavailable. The app still works online.';
    });
  }
})();
