const views = [
  ['Overview', 'playing', 'library'],
  ['Now Playing', 'playing', 'playing'],
  ['Database', 'library', 'library'],
  ['Playlist', 'queue', 'queue'],
  ['Paused', 'paused', 'paused'],
  ['No artwork', 'missing', 'missing']
];
const screens = [...document.querySelectorAll('.screen')];
const caption = document.querySelector('#caption');
const dots = document.querySelector('.dots');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.2,.76,.18,1)';
let current = 0;
let drag = null;
const sources = screens.map((button, i) => {
  const theme = i ? 'paper' : 'ink';
  return views.map(view => {
    const key = view[i+1], image = new Image(320,240);
    image.draggable = false;
    image.src = 'images/' + theme + '-' + key + '.png';
    image.alt = (i ? 'Paper' : 'Ink') + ' — ' + (key === 'library' ? 'Database' : 'King of Having Fun by Medium Build, ' + key);
    return image;
  });
});
views.forEach(() => dots.append(document.createElement('i')));
dots.firstChild.classList.add('on');
document.querySelector('.switch').hidden = false;
function animate(node, frames, duration) {
  if (!reduced.matches && node.animate) return node.animate(frames, { duration, easing:ease });
}
function settle(button) {
  const last = button.lastElementChild;
  button.replaceChildren(last);
  last.getAnimations().forEach(a => a.cancel());
  last.style.transform = '';
  return last;
}
function step(delta) {
  const offset = drag?.offset || 0;
  drag = null;
  const previous = current;
  current = (current + delta + views.length) % views.length;
  screens.forEach((button,i) => {
    const old = settle(button);
    if (views[previous][i+1] === views[current][i+1]) {
      if (offset) animate(old,[{transform:'translateX('+offset+'px)'},{transform:'none'}],220);
      return;
    }
    const next = sources[i][current];
    old.setAttribute('aria-hidden','true');
    next.removeAttribute('aria-hidden');
    button.append(next);
    const distance = button.clientWidth * delta;
    animate(old,[{transform:'translateX('+offset+'px)'},{transform:'translateX('+(-distance*.26)+'px)',opacity:0}],290);
    const enter = animate(next,[{transform:'translateX('+(distance*.22+offset)+'px)',opacity:0},{transform:'none',opacity:1}],300);
    if (enter) enter.onfinish = () => { if (button.lastElementChild === next) old.remove(); };
    else old.remove();
  });
  dots.children[previous].classList.remove('on');
  dots.children[current].classList.add('on');
  caption.textContent = views[current][0];
  animate(caption,[{transform:'translateX('+delta*9+'px)',opacity:0},{transform:'none',opacity:1}],240);
}
document.querySelector('#prev').onclick = () => step(-1);
document.querySelector('#next').onclick = () => step(1);
for (const button of screens) {
  let moved = false;
  button.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    moved = false;
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,offset:0};
    button.setPointerCapture(e.pointerId);
  };
  button.onpointermove = e => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX-drag.x;
    if (!moved && (Math.abs(dx)<7 || Math.abs(dx)<Math.abs(e.clientY-drag.y))) return;
    if (!moved) screens.forEach(settle);
    moved = true;
    drag.offset = reduced.matches ? 0 : 32 * Math.tanh(dx/100);
    screens.forEach(s => s.lastElementChild.style.transform = 'translateX('+drag.offset+'px)');
  };
  button.onpointerup = button.onpointercancel = e => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX-drag.x;
    if (moved && e.type === 'pointerup' && Math.abs(dx)>36) return step(dx<0 ? 1 : -1);
    if (moved) screens.forEach(s => {
      const image = s.lastElementChild;
      animate(image,[{transform:image.style.transform},{transform:'none'}],210);
      image.style.transform = '';
    });
    drag = null;
  };
  button.onclick = e => { if (!moved || !e.detail) step(1); };
}
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key==='ArrowLeft') step(-1);
  if (e.key==='ArrowRight') step(1);
});
