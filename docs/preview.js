const screenButton = document.querySelector('#screen');
const choices = document.querySelectorAll('[data-theme]');
const downloads = document.querySelector('details');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const views = [
  ['playing','Now Playing'], ['library','Database'], ['queue','Playlist'],
  ['paused','Paused'], ['missing','No artwork']
];
let index = 0;
let theme = 'ink';
let pointer;
let swiped = false;

function render(direction = 0) {
  const [key, label] = views[index];
  const name = theme === 'ink' ? 'Ink' : 'Paper';
  const src = 'images/' + theme + '-' + key + '.png';
  const next = new Image(320,240);
  next.draggable = false;
  next.alt = name + ', ' + label + (key === 'library' ? '' : ', King of Having Fun by Medium Build');
  next.src = src;
  choices.forEach(b => b.setAttribute('aria-pressed',b.dataset.theme === theme));
  document.querySelector('output').textContent = name + ', ' + label + ', ' + (index+1) + ' of ' + views.length;
  next.decode().then(() => {
    if (src !== 'images/' + theme + '-' + views[index][0] + '.png') return;
    const old = screenButton.lastElementChild;
    screenButton.replaceChildren(old,next);
    if (reduced.matches || !next.animate) return old.remove();
    const fade = next.animate([
      { opacity:0, transform:'translateX(' + direction*12 + 'px)' },
      { opacity:1, transform:'none' }
    ], {duration:220,easing:'cubic-bezier(.2,.7,.2,1)'});
    fade.onfinish = () => old.remove();
  }).catch(() => { screenButton.replaceChildren(next); });
}
function step(delta) {
  index = (index + delta + views.length) % views.length;
  render(delta);
}
document.querySelector('.themes').hidden = false;
choices.forEach(button => button.onclick = () => {
  if (button.dataset.theme === theme) return;
  theme = button.dataset.theme;
  render();
});
screenButton.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  swiped = false;
  pointer = {id:e.pointerId,x:e.clientX,y:e.clientY};
  screenButton.setPointerCapture(e.pointerId);
};
screenButton.onpointercancel = () => { pointer = null; };
screenButton.onpointerup = e => {
  if (e.pointerId !== pointer?.id) return;
  const dx = e.clientX - pointer.x;
  swiped = Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - pointer.y);
  pointer = null;
  if (swiped) step(dx < 0 ? 1 : -1);
};
screenButton.onclick = e => { if (!swiped || !e.detail) step(1); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && downloads.open) {
    downloads.open = false;
    downloads.querySelector('summary').focus();
  }
  if (downloads.open || e.metaKey || e.altKey || e.ctrlKey) return;
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
for (const event of ['click','focusin']) {
  document.addEventListener(event, e => {
    if (!downloads.contains(e.target) || (event === 'click' && e.target.closest('a'))) downloads.open = false;
  });
}
