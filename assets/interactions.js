const stationButtons = document.querySelectorAll('[data-stop]');
function showStation(selected) {
  for (const button of stationButtons) {
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}

const filterButtons = document.querySelectorAll('[data-filter]');
function filterProjects(selected) {
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  const category = selected.dataset.filter;
  for (const card of document.querySelectorAll('.work-card')) {
    card.hidden = category !== 'all' && card.dataset.type !== category;
  }
}

for (const button of stationButtons) {
  button.addEventListener('click', () => showStation(button));
}
if (stationButtons.length) showStation(stationButtons[0]);

for (const button of filterButtons) {
  button.addEventListener('click', () => filterProjects(button));
}
for (const group of document.querySelectorAll('[role="group"][hidden]')) {
  group.hidden = false;
}
