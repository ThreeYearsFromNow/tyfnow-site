// Testimonial slider: one quote at a time, previous and next buttons.
document.addEventListener('DOMContentLoaded', () => {
  for (const box of document.querySelectorAll('[data-quotes]')) {
    const items = [...box.querySelectorAll('figure')];
    let i = 0;
    const show = (n) => { items[i].hidden = true; i = (n + items.length) % items.length; items[i].hidden = false; };
    box.querySelector('[data-prev]')?.addEventListener('click', () => show(i - 1));
    box.querySelector('[data-next]')?.addEventListener('click', () => show(i + 1));
  }
});
