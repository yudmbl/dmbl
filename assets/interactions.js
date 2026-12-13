const search = document.getElementById('pub-search');
if (search) {
  const cards = Array.from(document.querySelectorAll('#publication-list .entry'));
  const message = document.getElementById('publication-search-empty');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    for (const card of cards) {
      card.hidden = !card.dataset.search.toLowerCase().includes(query);
      if (!card.hidden) matches++;
    }
    message.hidden = matches > 0;
  });
}
for (const control of document.querySelectorAll('.gallery-photo-toggle')) {
  const label = control.querySelector('.gallery-photo-action');
  const image = control.querySelector('img');
  image.addEventListener('contextmenu', event => event.preventDefault());
  control.addEventListener('click', () => {
    const enlarged = control.closest('.gallery-card').classList.toggle('gallery-expanded');
    label.textContent = enlarged ? control.dataset.collapse : control.dataset.enlarge;
    control.setAttribute('aria-label', label.textContent + ': ' + image.alt);
    control.setAttribute('aria-expanded', String(enlarged));
    control.scrollIntoView({block: 'nearest'});
  });
}
