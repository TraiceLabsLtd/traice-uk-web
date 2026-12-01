(() => {
  const $ = (selector) => document.querySelector(selector);
  const button = $('#follow');
  const buttonLabel = $('#follow-label');
  const hint = $('#hint');
  const scene = $('#scene');
  const clueLabel = $('#clue-label');
  const clueCopy = $('#clue-copy');
  const destination = $('#destination-label');
  const identityState = $('#identity-state');
  const revealCopy = $('#reveal-copy');
  const traveller = $('#traveller');
  const motionButton = $('#motion');
  const logo = $('#animated-logo svg');
  const paths = [...document.querySelectorAll('.route-lines path')];
  const waypoints = [...document.querySelectorAll('#waypoints circle')];
  const bars = [...document.querySelectorAll('.progress-track i')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const START = {
    label: 'A SINGLE SIGNAL',
    copy: 'It starts with a dot.<br>Where it leads is the interesting part.',
    next: 'Follow the trace',
    hint: 'A little curiosity goes a long way.'
  };
  const STAGES = [
    { label: 'A SIGNAL BECOMES A CLUE', copy: 'A dot tells you where.<br>A trace can tell you more.', next: 'Connect the clues', hint: 'One signal is only the beginning.' },
    { label: 'THE PATTERN STARTS TO APPEAR', copy: 'Separate moments.<br>A story beginning to emerge.', next: 'Bring it into view', hint: 'There’s a bigger picture here.' },
    { label: 'A DIFFERENT WAY TO SEE', copy: 'From connected vehicles<br>to clearer decisions.', next: 'Trace it again', hint: 'You’ve only seen the beginning.' }
  ];
  const DURATION = 1900;

  let paused = reduce.matches;
  let step = 0;
  let running = false;
  let frame = 0;

  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
  });

  /* ----- Motion control ----- */

  function applyMotionState() {
    document.body.classList.toggle('motion-paused', paused);
    motionButton.textContent = paused ? 'Play motion' : 'Pause motion';
    if (!logo || !logo.pauseAnimations) return;
    if (paused) {
      logo.setCurrentTime(5.6); // hold on the finished wordmark
      logo.pauseAnimations();
    } else {
      logo.unpauseAnimations();
    }
  }
  motionButton.addEventListener('click', () => { paused = !paused; applyMotionState(); });
  reduce.addEventListener('change', (event) => { paused = event.matches; applyMotionState(); });
  applyMotionState();

  /* ----- Keeping the action on screen ----- */

  const scrollBehavior = () => (paused ? 'auto' : 'smooth');

  function showScene() {
    const box = scene.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      scene.scrollIntoView({ block: 'nearest', behavior: scrollBehavior() });
    }
  }

  // The closing copy expands below the wordmark, usually below the fold.
  function showReveal() {
    const top = revealCopy.getBoundingClientRect().top + scrollY;
    const target = top + revealCopy.scrollHeight + 60 - innerHeight;
    if (target > scrollY) scrollTo({ top: target, behavior: scrollBehavior() });
  }

  /* ----- The trace ----- */

  function setCopy(stage) {
    clueLabel.textContent = stage.label;
    clueCopy.innerHTML = stage.copy;
    buttonLabel.textContent = stage.next;
    hint.textContent = stage.hint;
  }

  function setBusy(busy) {
    running = busy;
    // aria-disabled rather than disabled, so keyboard focus stays on the button
    if (busy) button.setAttribute('aria-disabled', 'true');
    else button.removeAttribute('aria-disabled');
  }

  function finish(index) {
    const path = paths[index];
    const end = path.getPointAtLength(path.getTotalLength());
    path.style.strokeDashoffset = 0;
    traveller.setAttribute('transform', `translate(${end.x} ${end.y})`);
    waypoints[index + 1].style.fill = '#ff5c76';
    bars[index].classList.add('done');
    setCopy(STAGES[index]);
    step = index + 1;
    setBusy(false);

    if (step === STAGES.length) {
      destination.style.opacity = 1;
      identityState.textContent = 'CONNECTED VEHICLE INTELLIGENCE. COMING SOON.';
      revealCopy.classList.add('visible');
      if (logo && !paused && logo.setCurrentTime) logo.setCurrentTime(0);
      showReveal();
    }
  }

  function reset() {
    cancelAnimationFrame(frame);
    step = 0;
    setBusy(false);
    paths.forEach((path) => { path.style.strokeDashoffset = path.getTotalLength(); });
    traveller.setAttribute('transform', 'translate(100 355)');
    waypoints.slice(1).forEach((point) => { point.style.fill = ''; });
    bars.forEach((bar) => bar.classList.remove('done'));
    destination.style.opacity = '';
    identityState.textContent = 'SOMETHING NEW IS COMING INTO VIEW.';
    revealCopy.classList.remove('visible');
    setCopy(START);
    showScene();
  }

  button.addEventListener('click', () => {
    if (running) return;
    if (step === STAGES.length) { reset(); return; }

    const index = step;
    const path = paths[index];
    const length = path.getTotalLength();
    showScene();
    if (paused) { finish(index); return; }

    setBusy(true);
    const start = performance.now();
    function tick(now) {
      if (paused) { finish(index); return; }
      const raw = Math.min(1, (now - start) / DURATION);
      const eased = raw * raw * (3 - 2 * raw);
      const point = path.getPointAtLength(eased * length);
      path.style.strokeDashoffset = length * (1 - eased);
      traveller.setAttribute('transform', `translate(${point.x} ${point.y})`);
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish(index);
    }
    frame = requestAnimationFrame(tick);
  });
})();
