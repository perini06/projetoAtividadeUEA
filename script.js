(() => {
  const slidesEl = document.getElementById('slides');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const indicatorsEl = document.getElementById('indicators');
  const yearEl = document.getElementById('year');

  let current = 0;
  let interval = null;

  function goTo(index){
    current = (index + slides.length) % slides.length;
    slidesEl.style.transform = `translateX(-${current * 100}%)`;
    updateIndicators();
  }

  function next(){ goTo(current + 1) }
  function prev(){ goTo(current - 1) }

  function startAuto(){
    stopAuto();
    interval = setInterval(next, 5000);
  }
  function stopAuto(){ if(interval){ clearInterval(interval); interval = null } }

  // build indicators
  slides.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.setAttribute('role','tab');
    btn.ariaLabel = `Ir para slide ${i+1}`;
    btn.addEventListener('click', () => { goTo(i); startAuto(); });
    indicatorsEl.appendChild(btn);
  });

  function updateIndicators(){
    Array.from(indicatorsEl.children).forEach((b, i) => {
      b.classList.toggle('active', i === current);
      b.setAttribute('aria-selected', i === current);
    });
  }

  // Controls
  nextBtn.addEventListener('click', () => { next(); startAuto(); });
  prevBtn.addEventListener('click', () => { prev(); startAuto(); });

  // Pause on hover
  const carousel = document.getElementById('carousel');
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  // keyboard
  document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });

  // Replace image handlers
  document.querySelectorAll('.slide').forEach((figure, idx) => {
    const fileInput = figure.querySelector('.replace-input');
    const replaceBtn = figure.querySelector('.replace-btn');
    const img = figure.querySelector('img');

    replaceBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if(!f) return;
      const url = URL.createObjectURL(f);
      img.src = url;
      img.alt = f.name;
    });
  });

  // init
  goTo(0);
  startAuto();
  updateIndicators();
  yearEl.textContent = new Date().getFullYear();
})();
