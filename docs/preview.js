const views = [
  ['Overview', 'playing', 'library'],
  ['Now Playing', 'playing', 'playing'],
  ['Database', 'library', 'library'],
  ['Playlist', 'queue', 'queue'],
  ['Paused', 'paused', 'paused'],
  ['No artwork', 'missing', 'missing']
];
const pair = document.querySelector('.pair');
const screens = document.querySelectorAll('.screen img');
let current = 0;
function step(delta) {
  current = (current + delta + views.length) % views.length;
  const view = views[current];
  screens.forEach((image, i) => {
    const theme = i === 0 ? 'Ink' : 'Paper';
    const key = view[i + 1];
    image.src = 'images/' + theme.toLowerCase() + '-' + key + '.png';
    image.alt = theme + ' — ' + (key === 'library' ? 'Database' : 'King of Having Fun by Medium Build, ' + key);
  });
  document.querySelector('output').textContent = view[0];
}
document.querySelector('.switch').hidden = false;
document.querySelector('#prev').onclick = () => step(-1);
document.querySelector('#next').onclick = () => step(1);
pair.querySelectorAll('button').forEach(button => button.onclick = () => step(1));
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});
