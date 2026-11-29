const backdrop = document.querySelector('#modal');
const dialog = backdrop.querySelector('.modal');
const openButton = document.querySelector('[data-modal-open]');
const closeButton = backdrop.querySelector('[data-modal-close]');

function closeDialog() {
  backdrop.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  openButton.focus();
}

openButton.addEventListener('click', () => {
  backdrop.classList.add('is-open');
  document.body.classList.add('modal-open');
  dialog.focus();
});

closeButton.addEventListener('click', closeDialog);
backdrop.addEventListener('click', event => {
  if (event.target === backdrop) closeDialog();
});
backdrop.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeDialog();
  if (event.key !== 'Tab') return;
  const controls = dialog.querySelectorAll('a[href], button, input, textarea');
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && [first, dialog].includes(document.activeElement)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.reset();
  closeDialog();
});

document
  .querySelector('.subscription-form')
  .addEventListener('submit', event => {
    event.preventDefault();
    event.currentTarget.reset();
  });
