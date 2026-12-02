(() => {
  const $ = (selector) => document.querySelector(selector);
  const scene = $('#scene');
  const destination = $('#destination-label');
  const traveller = $('#traveller');
  const motionButton = $('#motion');
  const logo = $('#animated-logo svg');
  const paths = [...document.querySelectorAll('.route-lines path')];
  const waypoints = [...document.querySelectorAll('#waypoints circle')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const SEGMENT_MS = 1700; // time to draw each leg of the route
  const PAUSE_MS = 350;    // beat at each waypoint

  let paused = reduce.matches;
  let started = false;
  let done = false;
  let frame = 0;
  let timer = 0;

  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
  });

  /* ----- The route draws itself once, when the illustration is in view ----- */

  function completeSegment(index) {
    const path = paths[index];
    const end = path.getPointAtLength(path.getTotalLength());
    path.style.strokeDashoffset = 0;
    traveller.setAttribute('transform', `translate(${end.x} ${end.y})`);
    waypoints[index + 1].style.fill = '#ff5c76';
  }

  function finishAll() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    paths.forEach((_, index) => completeSegment(index));
    destination.style.opacity = 1;
    done = true;
  }

  function drawSegment(index) {
    if (index === paths.length) { destination.style.opacity = 1; done = true; return; }
    const path = paths[index];
    const length = path.getTotalLength();
    const start = performance.now();
    function tick(now) {
      const raw = Math.min(1, (now - start) / SEGMENT_MS);
      const eased = raw * raw * (3 - 2 * raw);
      const point = path.getPointAtLength(eased * length);
      path.style.strokeDashoffset = length * (1 - eased);
      traveller.setAttribute('transform', `translate(${point.x} ${point.y})`);
      if (raw < 1) { frame = requestAnimationFrame(tick); return; }
      completeSegment(index);
      timer = setTimeout(() => drawSegment(index + 1), PAUSE_MS);
    }
    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (started) return;
    started = true;
    if (paused) finishAll();
    else timer = setTimeout(() => drawSegment(0), 500);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { observer.disconnect(); start(); }
    }, { threshold: 0.35 });
    observer.observe(scene);
  } else {
    start();
  }

  /* ----- Motion control ----- */

  function applyMotionState() {
    document.body.classList.toggle('motion-paused', paused);
    motionButton.textContent = paused ? 'Play motion' : 'Pause motion';
    if (paused && started && !done) finishAll();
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
})();
