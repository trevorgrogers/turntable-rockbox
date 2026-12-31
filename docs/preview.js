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

const display = screenButton.querySelector('.display');
const statusText = document.querySelector('#state');
const screens = {};
for (const name of ['ink','paper']) {
  screens[name] = views.map(([key, label], i) => {
    const image = name === 'ink' && !i ? display.querySelector('img') : new Image(320,240);
    image.draggable = false;
    image.alt = label;
    image.src = 'images/' + name + '-' + key + '.png';
    return image;
  });
}

function show(direction = 0) {
  const current = screens[theme][index];
  const previous = display.lastElementChild;
  for (const animation of display.getAnimations({subtree:true})) animation.cancel();
  display.replaceChildren(current);
  if (direction && !reduced.matches && previous !== current) {
    display.prepend(previous);
    const timing = {duration:260, easing:'cubic-bezier(.22,.76,.22,1)'};
    previous.animate([{transform:'translateX(0)'}, {transform:'translateX(' + -direction*100 + '%)'}], timing);
    const slide = current.animate([{transform:'translateX(' + direction*100 + '%)'}, {transform:'translateX(0)'}], timing);
    slide.onfinish = () => {
      if (display.lastElementChild === current) previous.remove();
    };
  }
  const name = theme === 'ink' ? 'Ink' : 'Paper';
  statusText.textContent = name + ', ' + views[index][1] + ', ' + (index+1) + ' of ' + views.length;
}
function setTheme(value) {
  theme = value;
  choices.forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === theme));
  show();
}
function step(delta) {
  index = (index + delta + views.length) % views.length;
  show(delta);
}
setTheme(theme);
document.querySelector('.themes').hidden = false;
choices.forEach(button => button.onclick = () => {
  if (button.dataset.theme !== theme) setTheme(button.dataset.theme);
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
