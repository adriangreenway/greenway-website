(function () {
  var KEY = 'thanksgiving-for-one:checked';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Checklist
  var boxes = document.querySelectorAll('input[type="checkbox"][data-id]');
  var state = load();
  boxes.forEach(function (box) {
    box.checked = !!state[box.dataset.id];
    box.addEventListener('change', function () {
      if (box.checked) state[box.dataset.id] = true; else delete state[box.dataset.id];
      save(state);
    });
  });
  document.getElementById('reset').addEventListener('click', function () {
    if (!window.confirm('Uncheck every item?')) return;
    state = {};
    save(state);
    boxes.forEach(function (box) { box.checked = false; });
  });

  // Steps: one at a time
  var steps = document.querySelectorAll('.step');
  var navButtons = document.querySelectorAll('#step-nav button');
  var back = document.getElementById('back');
  var next = document.getElementById('next');
  var current = 0;

  function show(i, focus) {
    current = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach(function (s, n) { s.hidden = n !== current; });
    navButtons.forEach(function (b, n) {
      if (n === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.setAttribute('aria-label', 'Step ' + (n + 1));
    });
    back.disabled = current === 0;
    next.disabled = current === steps.length - 1;
    if (focus) {
      steps[current].focus({ preventScroll: true });
      document.getElementById('steps').scrollIntoView({ block: 'start' });
    }
  }

  navButtons.forEach(function (b) {
    b.addEventListener('click', function () { show(Number(b.dataset.step), true); });
  });
  back.addEventListener('click', function () { show(current - 1, true); });
  next.addEventListener('click', function () { show(current + 1, true); });

  document.getElementById('step-nav').hidden = false;
  document.getElementById('step-controls').hidden = false;
  show(0, false);
})();
