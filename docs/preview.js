const screens = ['playing','library','queue','paused','missing'];
const labels = ['Now Playing','Database','Playlist','Paused','No artwork'];
let theme = 'ink', index = 0;
const byId = id => document.getElementById(id);
const path = n => 'images/' + theme + '-' + screens[n] + '.png';
function show(n) {
  index = (n + screens.length) % screens.length;
  const name = theme === 'ink' ? 'Ink' : 'Paper';
  byId('display').src = path(index);
  byId('display').alt = name + ' preview, ' + labels[index] + (index === 1 ? "" : ", King of Having Fun by Medium Build");
  byId('caption').textContent = '0' + (index+1) + ' / 05　 ' + labels[index];
  byId('single').textContent = 'Download ' + name + ' only';
  byId('single').href = document.querySelector('.cta').href.replace('Both',name);
  document.querySelectorAll('[data-theme]').forEach(b => b.setAttribute('aria-pressed',b.dataset.theme===theme));
  document.querySelectorAll('figure img').forEach((im,i) => im.src = path([1,2,4][i]));
}
document.querySelectorAll('button').forEach(b => b.onclick = () => {
  if (b.dataset.theme) theme=b.dataset.theme;
  if (b.id==='pause') return show(index===3 ? 0 : 3);
  show(b.dataset.screen !== undefined ? Number(b.dataset.screen) : index+Number(b.dataset.step||0));
});
document.addEventListener('keydown', e => {
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key==='ArrowLeft') show(index-1);
  if (e.key==='ArrowRight') show(index+1);
});
