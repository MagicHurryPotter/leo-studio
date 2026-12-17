const address = new URL(location.href);
const allowed = new Set(['home', 'services', 'work', 'about']);
const legacy = { '#work': 'work', '#products': 'work', '#practice': 'services', '#contact': 'about', '#about': 'about', '#approach': 'about' };
const requestedView = address.searchParams.get('view');
const activeView = allowed.has(requestedView) ? requestedView : legacy[address.hash] || 'home';

for (const panel of document.querySelectorAll('[data-sheet]')) panel.hidden = panel.dataset.sheet !== activeView;
for (const link of document.querySelectorAll('[data-view]')) {
  if (link.dataset.view === activeView) link.setAttribute('aria-current', 'page');
}

function applyLinkLanguage() {
  const language = document.querySelector('.language-picker').value;
  for (const link of document.querySelectorAll('a[href*="?view="]')) {
    const destination = new URL(link.href);
    destination.searchParams.set('lang', language);
    link.href = destination.href;
  }
}

applyLinkLanguage();
document.querySelector('.language-picker').addEventListener('change', applyLinkLanguage);
if (address.hash) {
  const anchor = document.getElementById(address.hash.slice(1));
  if (anchor) requestAnimationFrame(() => anchor.scrollIntoView());
}
