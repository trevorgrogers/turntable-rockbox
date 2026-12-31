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

const cards = views.map(([key, label], i) => {
  const card = i ? new Image(320,240) : screenButton.querySelector('img');
  card.draggable = false;
  card.alt = label + (key === 'library' ? '' : ', King of Having Fun by Medium Build');
  if (i) screenButton.append(card);
  return card;
});

function arrange(delta = 0) {
  const previous = cards[(index - delta + cards.length) % cards.length];
  cards.forEach((card, i) => {
    const relative = (i - index + cards.length) % cards.length;
    const before = getComputedStyle(card);
    const start = {transform:before.transform, opacity:before.opacity, filter:before.filter, boxShadow:before.boxShadow};
    card.getAnimations().filter(a => !a.transitionProperty).forEach(a => a.cancel());
    card.dataset.place = relative === 0 ? 'front' : relative === 1 ? 'right' :
      relative === cards.length-1 ? 'left' : 'back';
    card.setAttribute('aria-hidden', String(relative !== 0));
    if (!delta || reduced.matches || !card.animate) return;
    const after = getComputedStyle(card);
    const end = {transform:after.transform, opacity:after.opacity, filter:after.filter, boxShadow:after.boxShadow};
    if (card === previous) {
      // Lift the top card clear, then tuck it behind the new front.
      const out = 'translate(' + (-delta*62) + '%, -9%) rotate(' + (-delta*17) + 'deg) scale(.98)';
      card.animate([
        {...start, zIndex:4, easing:'cubic-bezier(.35,0,.4,1)'},
        {transform:out, filter:end.filter, opacity:0, zIndex:4, offset:.46},
        {transform:out, filter:end.filter, opacity:0, zIndex:1, offset:.47, easing:'cubic-bezier(.2,.78,.2,1)'},
        {...end, zIndex:relative === 1 ? 2 : 1}
      ], {duration:480});
    } else {
      card.animate([start,end],{duration:relative === 0 ? 305 : 410,easing:'cubic-bezier(.24,.8,.2,1)'});
    }
  });
  const name = theme === 'ink' ? 'Ink' : 'Paper';
  document.querySelector('output').textContent = name + ', ' + views[index][1] + ', ' + (index+1) + ' of ' + views.length;
}
function setTheme(value) {
  theme = value;
  screenButton.dataset.theme = theme;
  choices.forEach(b => b.setAttribute('aria-pressed',b.dataset.theme === theme));
  cards.forEach((card, i) => {
    card.src = 'images/' + theme + '-' + views[i][0] + '.png';
  });
  arrange();
}
function step(delta) {
  index = (index + delta + views.length) % views.length;
  arrange(delta);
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
screenButton.onpointermove = e => {
  if (pointer?.id !== e.pointerId || reduced.matches) return;
  const dx = e.clientX - pointer.x;
  if (Math.abs(dx) < Math.abs(e.clientY - pointer.y)) return;
  cards[index].style.translate = 34 * Math.tanh(dx / 90) + 'px 0';
};
function releaseDrag() {
  cards.forEach(card => card.style.removeProperty('translate'));
  pointer = null;
}
screenButton.onpointercancel = releaseDrag;
screenButton.onpointerup = e => {
  if (e.pointerId !== pointer?.id) return;
  const dx = e.clientX - pointer.x;
  swiped = Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - pointer.y);
  releaseDrag();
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
