const workflow = document.querySelector('.workflow');
const playButton = workflow.querySelector('.workflow-play');
const stages = [...workflow.querySelectorAll('input[name="job-stage"]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const holdTimes = [1700, 2100, 1600];
let timer;

function stopSequence() {
  window.clearTimeout(timer);
  delete workflow.dataset.playing;
  playButton.textContent = 'Play sequence';
}

function showStage(index) {
  stages[index].checked = true;
  timer = window.setTimeout(() => {
    if (index + 1 === stages.length) stopSequence();
    else showStage(index + 1);
  }, holdTimes[index]);
}

function updateMotionPreference() {
  const wasFocused = document.activeElement === playButton;
  stopSequence();
  playButton.hidden = reducedMotion.matches;
  if (playButton.hidden && wasFocused) stages.find(stage => stage.checked).focus();
}

playButton.addEventListener('click', () => {
  if (reducedMotion.matches) return;
  if (workflow.dataset.playing) {
    stopSequence();
    return;
  }

  workflow.dataset.playing = 'true';
  playButton.textContent = 'Stop sequence';
  showStage(0);
});

for (const stage of stages) {
  stage.addEventListener('click', stopSequence);
  stage.addEventListener('input', stopSequence);
}

reducedMotion.addEventListener('change', updateMotionPreference);
updateMotionPreference();
