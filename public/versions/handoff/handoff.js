(() => {
  const stage = document.querySelector('.handoff-stage');
  const play = stage.querySelector('.handoff-play');
  const choices = [...stage.querySelectorAll('input[type="radio"]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const durations = [2400, 2500, 3500];
  let state = 'idle';
  let timer;
  let deadline;
  let remaining;

  function setState(value) {
    state = value;
    play.textContent = {
      idle: 'Play sequence',
      playing: 'Pause sequence',
      paused: 'Resume sequence',
      finished: 'Replay sequence'
    }[value];
  }

  function resetPlayback() {
    window.clearTimeout(timer);
    delete stage.dataset.paused;
    delete stage.dataset.motion;
    setState('idle');
  }

  function schedule(index, duration) {
    deadline = performance.now() + duration;
    timer = window.setTimeout(() => {
      if (index === choices.length - 1) {
        delete stage.dataset.motion;
        setState('finished');
      } else {
        showStage(index + 1);
      }
    }, duration);
  }

  function showStage(index) {
    choices[index].checked = true;
    stage.dataset.motion = '';
    schedule(index, durations[index]);
  }

  play.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    if (state === 'playing') {
      window.clearTimeout(timer);
      remaining = Math.max(0, deadline - performance.now());
      stage.dataset.paused = '';
      setState('paused');
      return;
    }
    if (state === 'paused') {
      delete stage.dataset.paused;
      setState('playing');
      schedule(choices.findIndex(choice => choice.checked), remaining);
      return;
    }
    setState('playing');
    showStage(0);
  });

  for (const choice of choices) {
    choice.addEventListener('input', () => {
      resetPlayback();
      if (!reducedMotion.matches) stage.dataset.motion = '';
    });
    choice.addEventListener('click', () => {
      if (state === 'playing' || state === 'paused') resetPlayback();
    });
  }

  function syncMotionPreference() {
    const hadFocus = document.activeElement === play;
    resetPlayback();
    play.hidden = reducedMotion.matches;
    if (play.hidden && hadFocus) choices.find(choice => choice.checked).focus();
  }

  reducedMotion.addEventListener('change', syncMotionPreference);
  syncMotionPreference();
})();
