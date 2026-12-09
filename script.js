(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 흐르는 띠: 문구를 두 번 이어 붙여 끊김 없이 반복 */
  var items = [
    '2027 WINTER ENGLISH',
    '1월 5일(화) 개강',
    '선착순 모집',
    '파닉스 완성',
    '문법이 쓰기다',
    '원서 읽기',
    '예비중등',
    'NELT',
    '문의 031-558-9109'
  ];
  var track = document.getElementById('ticker');
  if (track) {
    var html = items.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    track.innerHTML = html + html;
  }

  /* 스크롤하면 나타나는 요소 */
  var targets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('in'); });
  }

  /* 사진 슬라이드: 버튼, 점, 키보드 */
  document.querySelectorAll('[data-car]').forEach(function (car) {
    var trackEl = car.querySelector('.car-track');
    var figs = trackEl.querySelectorAll('figure');
    var dots = car.querySelector('.dots');
    figs.forEach(function () { dots.appendChild(document.createElement('i')); });
    var dotEls = dots.querySelectorAll('i');

    function step() {
      var f = figs[0], gap = parseFloat(getComputedStyle(trackEl).columnGap) || 12;
      return f.getBoundingClientRect().width + gap;
    }
    function current() { return Math.round(trackEl.scrollLeft / step()); }
    function mark() {
      var i = Math.min(current(), dotEls.length - 1);
      dotEls.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    }
    function go(dir) {
      var i = Math.max(0, Math.min(figs.length - 1, current() + dir));
      trackEl.scrollTo({ left: i * step(), behavior: reduce ? 'auto' : 'smooth' });
    }
    car.querySelector('.prev').addEventListener('click', function () { go(-1); });
    car.querySelector('.next').addEventListener('click', function () { go(1); });
    trackEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    trackEl.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
    mark();
  });

  /* 하단 상담 바: 조금 내려가면 올라옴 */
  var dock = document.getElementById('dock');
  function toggleDock() {
    if (dock) dock.classList.toggle('show', (window.scrollY || document.documentElement.scrollTop) > 260);
  }
  addEventListener('scroll', toggleDock, { passive: true });
  toggleDock();

  /* 첫 화면 눈 내리는 효과 (은은하게) */
  var c = document.getElementById('snow');
  if (!c || !c.getContext || reduce) return;
  var x = c.getContext('2d'), flakes = [], w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size);
  for (var i = 0; i < 46; i++) {
    flakes.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.9 + 0.6, s: Math.random() * 0.45 + 0.2,
      o: Math.random() * 6.28, a: Math.random() * 0.35 + 0.25
    });
  }
  (function tick() {
    x.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s; f.o += 0.01; f.x += Math.sin(f.o) * 0.35;
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      x.fillStyle = 'rgba(235,224,200,' + f.a + ')';
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill();
    }
    requestAnimationFrame(tick);
  })();
})();
