// Projektien suodatus
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'Kaikki' && card.dataset.category !== button.dataset.filter;
  });
}));
// Todistusten suurennus vain sivulla, jolla dialogi on olemassa
const dialog = document.querySelector('#certificateDialog');
const large = document.querySelector('#largeCertificate');
if (dialog && large) {
  let opener;
  document.querySelectorAll('.certificate-button').forEach(button => button.addEventListener('click', () => {
    opener = button;
    const image = button.querySelector('img');
    large.src = image.src;
    large.alt = image.alt;
    dialog.showModal();
  }));
  dialog.querySelector('.certificate-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
}

