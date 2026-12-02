'use strict';
// Contagens derivadas dos arquivos TXT; os Markdown não foram somados novamente.
const groups = {
  total: { label: 'dos dois grupos', total: 16859, entries: [['Você',5867],['Antoin',2697],['Ana Lívia',2546],['Bea',1775],['Breninhoooo',1191],['ana Transparente',963],['Jujuzinha',786],['Kazuo',561],['Demais participantes',1073]] },
  ideal: { label: 'do Idealzinho', total: 9360, entries: [['Você',3282],['Antoin',1683],['Ana Lívia',1268],['ana Transparente',963],['Breninhoooo',619],['Jujuzinha',571],['Bea',522],['Kazuo',186],['Demais participantes',266]] },
  juncao: { label: 'da Junção', total: 7499, entries: [['Você',2585],['Ana Lívia',1278],['Bea',1253],['Antoin',1014],['Breninhoooo',572],['Kazuo',375],['Jujuzinha',215],['Demais participantes',207]] }
};
const number = new Intl.NumberFormat('pt-BR');
const percent = new Intl.NumberFormat('pt-BR', {minimumFractionDigits:1, maximumFractionDigits:1});
const ranking = document.getElementById('ranking');
function renderRanking(key) {
  const group = groups[key];
  ranking.replaceChildren();
  const max = Math.max(...group.entries.map(entry => entry[1]));
  group.entries.forEach(([name, count]) => {
    const row = document.createElement('li');
    const head = document.createElement('div'); head.className = 'rank-head';
    const label = document.createElement('span'); label.textContent = name;
    const value = document.createElement('strong'); value.textContent = number.format(count) + ' ';
    const share = document.createElement('small'); share.textContent = percent.format(count / group.total * 100) + '%';
    value.append(share); head.append(label, value);
    const track = document.createElement('div'); track.className = 'bar-track'; track.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('span'); bar.className = 'bar'; bar.style.setProperty('--width', `${count / max * 100}%`);
    track.append(bar); row.append(head,track); ranking.append(row);
  });
  document.getElementById('ranking-description').textContent = `Participação nas ${number.format(group.total)} mensagens ${group.label}. Barras proporcionais ao maior volume.`;
  document.querySelectorAll('[data-group]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.group === key)));
}
document.querySelectorAll('[data-group]').forEach(button => button.addEventListener('click', () => renderRanking(button.dataset.group)));
renderRanking('total');
const progress = document.getElementById('progress');
let framePending = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? Math.max(0, Math.min(100, window.scrollY / max * 100)) : 0}%`;
  framePending = false;
}
function queueProgress() { if (!framePending) { framePending = true; requestAnimationFrame(updateProgress); } }
window.addEventListener('scroll', queueProgress, {passive:true});
window.addEventListener('resize', queueProgress);
document.querySelector('details').addEventListener('toggle', queueProgress);
updateProgress();
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.sidebar nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
        });
      }
    });
  }, {rootMargin:'-15% 0px -65% 0px', threshold:0});
  document.querySelectorAll('.report-content > section').forEach(section => observer.observe(section));
}
