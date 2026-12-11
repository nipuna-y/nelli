document.addEventListener('DOMContentLoaded',()=>{
  const slides=[...document.querySelectorAll('.hero-slide')];
  const dots=[...document.querySelectorAll('.hero-dot')];
  let current=0,timer;
  const duration=6500;
  const total=slides.length;

  function resetProgress(){
    dots.forEach(dot=>{
      dot.classList.remove('active');
      void dot.offsetWidth;
    });
  }

  function show(i){
    current=(i+total)%total;
    slides.forEach((slide,n)=>slide.classList.toggle('active',n===current));
    resetProgress();
    document.querySelectorAll('.hero-dots').forEach(row=>{
      if (row.children.length !== total) {
        row.innerHTML = Array.from({length: total}, (_, index) =>
          `<button type="button" aria-label="Banner ${index + 1}" class="hero-dot${index === current ? ' active' : ''}"></button>`
        ).join('');
        [...row.querySelectorAll('.hero-dot')].forEach((dot,index)=>dot.onclick=()=>show(index));
      } else {
        const rowDots=[...row.querySelectorAll('.hero-dot')];
        rowDots.forEach((dot,index)=>dot.classList.toggle('active',index===current));
      }
    });
    clearTimeout(timer);
    timer=setTimeout(()=>show(current+1),duration);
  }

  document.querySelector('.hero-arrow.next').onclick=()=>show(current+1);
  document.querySelector('.hero-arrow.prev').onclick=()=>show(current-1);
  document.querySelectorAll('.hero-dots').forEach(row=>{
    [...row.querySelectorAll('.hero-dot')].forEach((dot,index)=>dot.onclick=()=>show(index));
  });
  show(0);

  document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{
    document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('active'));
    link.classList.add('active');
  }));

  const mobileToggle=document.getElementById('mobileMenuToggle');
  const mobileNav=document.querySelector('.nav');
  if(mobileToggle && mobileNav){
    const closeMobileMenu=()=>{
      mobileNav.classList.remove('mobile-open');
      mobileToggle.setAttribute('aria-expanded','false');
      mobileToggle.setAttribute('aria-label','Open navigation menu');
    };
    mobileToggle.addEventListener('click',()=>{
      const open=!mobileNav.classList.contains('mobile-open');
      mobileNav.classList.toggle('mobile-open',open);
      mobileToggle.setAttribute('aria-expanded',String(open));
      mobileToggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
    });
    mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMobileMenu));
    document.addEventListener('keydown',event=>{ if(event.key==='Escape') closeMobileMenu(); });
  }
  // Section-aware navigation: Home goes to the exact document top; App links
  // center the entire showcase card in the viewport on desktop. The desktop
  // calculation intentionally uses the full viewport so the card has the same
  // visual space above and below it, matching the reference layout. Mobile keeps
  // the natural stacked scroll position.
  const scrollToTarget = (target) => {
    if (!target) return;
    const targetRect = target.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const isDesktop = window.matchMedia('(min-width: 1001px)').matches;

    if (isDesktop) {
      const centeredTop = Math.max(0, (viewportHeight - targetRect.height) / 2);
      // Keep the section visually centered, with a small downward offset to
      // match the site's reference composition.
      const visualOffset = 55;
      const y = Math.max(0, window.scrollY + targetRect.top - centeredTop - visualOffset);
      window.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }

    // Mobile/tablet: keep the section naturally visible below the sticky header.
    const header = document.querySelector('.header');
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const y = Math.max(0, window.scrollY + targetRect.top - headerHeight - 16);
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  document.querySelectorAll('a[href="#home"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      history.replaceState(null, '', '#home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('active'));
      const homeLink = document.querySelector('.nav a[href="#home"]');
      if (homeLink) homeLink.classList.add('active');
    });
  });

  document.querySelectorAll('a[href="#app"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      history.replaceState(null, '', '#app');
      const target = document.querySelector('.app-showcase');
      scrollToTarget(target);
      document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('active'));
      const appLink = document.querySelector('.nav a[href="#app"]');
      if (appLink) appLink.classList.add('active');
    });
  });

  document.querySelectorAll('.store-card').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();
    alert('Add the official '+a.dataset.store+' Nelli App link in script.js before publishing.');
  }));
  document.getElementById('subscribeBtn').addEventListener('click',()=>alert('Thanks! Newsletter subscription UI is ready. Connect it to your email service to make it live.'));
  document.getElementById('searchBtn').addEventListener('click',()=>{
    const q=prompt('Search Nelli App');
    if(q) alert('Search UI ready for: '+q);
  });
});


// Mouse-tracking luminous lime glow inside the app feature list.
const featureList = document.querySelector('.app-showcase .feature-list');
if (featureList && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const updateFeatureGlow = (event) => {
    const rect = featureList.getBoundingClientRect();
    featureList.style.setProperty('--feature-mx', `${event.clientX - rect.left}px`);
    featureList.style.setProperty('--feature-my', `${event.clientY - rect.top}px`);
    featureList.classList.add('is-pointer-active');
  };

  featureList.addEventListener('pointerenter', updateFeatureGlow);
  featureList.addEventListener('pointermove', updateFeatureGlow);
  featureList.addEventListener('pointerleave', () => {
    featureList.classList.remove('is-pointer-active');
  });
}

// Subtle pointer-driven depth for the app phone showcase.
const phoneStage = document.querySelector('.phones');
if (phoneStage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const frontPhone = phoneStage.querySelector('.phone.front');
  const backPhone = phoneStage.querySelector('.phone.back');
  const glow = phoneStage.querySelector('.phone-glow');

  phoneStage.addEventListener('pointermove', (event) => {
    const rect = phoneStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    if (frontPhone) frontPhone.style.transform = `translate(${x * 10}px, ${y * 8 - 4}px) rotate(${-4 + x * 2.5}deg) scale(1.04)`;
    if (backPhone) backPhone.style.transform = `translate(${x * -7}px, ${y * -5 - 2}px) rotate(${8 + x * 2}deg) scale(.94)`;
    if (glow) glow.style.transform = `translate(calc(-50% + ${x * 18}px), ${y * 10}px) scale(1.06)`;
  });

  phoneStage.addEventListener('pointerleave', () => {
    if (frontPhone) frontPhone.style.transform = '';
    if (backPhone) backPhone.style.transform = '';
    if (glow) glow.style.transform = '';
  });
}


// Merchandise carousel: arrows, pagination and mouse/touch drag.
const merchViewport = document.querySelector('.products-viewport');
const merchTrack = document.getElementById('merchTrack');
const merchPrev = document.querySelector('.merch-prev');
const merchNext = document.querySelector('.merch-next');
const merchDots = document.getElementById('merchDots');

if (merchViewport && merchTrack) {
  const merchItems = [...merchTrack.querySelectorAll('.product')];
  let merchIndex = 0;
  let merchStartX = 0;
  let merchStartTranslate = 0;
  let merchDragging = false;

  const visibleCount = () => window.innerWidth <= 520 ? 1 : window.innerWidth <= 760 ? 2 : window.innerWidth <= 1100 ? 3 : 4;
  const maxIndex = () => Math.max(0, merchItems.length - visibleCount());

  function buildDots() {
    merchDots.innerHTML = '';
    for (let i = 0; i <= maxIndex(); i++) {
      const dot = document.createElement('button');
      dot.className = 'merch-dot' + (i === merchIndex ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show merchandise page ${i + 1}`);
      dot.onclick = () => { merchIndex = i; updateMerch(); };
      merchDots.appendChild(dot);
    }
  }

  function getStep() {
    const item = merchItems[0];
    if (!item) return 0;
    return item.getBoundingClientRect().width + parseFloat(getComputedStyle(merchTrack).gap || 0);
  }

  function updateMerch() {
    merchIndex = Math.max(0, Math.min(merchIndex, maxIndex()));
    merchTrack.style.transform = `translate3d(${-merchIndex * getStep()}px,0,0)`;
    [...merchDots.children].forEach((dot, i) => dot.classList.toggle('active', i === merchIndex));
    merchPrev.disabled = merchIndex === 0;
    merchNext.disabled = merchIndex === maxIndex();
    merchPrev.style.opacity = merchIndex === 0 ? '.45' : '1';
    merchNext.style.opacity = merchIndex === maxIndex() ? '.45' : '1';
  }

  merchPrev.addEventListener('click', () => { merchIndex--; updateMerch(); });
  merchNext.addEventListener('click', () => { merchIndex++; updateMerch(); });

  merchViewport.addEventListener('pointerdown', (e) => {
    merchDragging = true;
    merchStartX = e.clientX;
    merchStartTranslate = -merchIndex * getStep();
    merchTrack.classList.add('is-dragging');
    merchViewport.classList.add('is-dragging');
    merchViewport.setPointerCapture(e.pointerId);
  });

  merchViewport.addEventListener('pointermove', (e) => {
    if (!merchDragging) return;
    const delta = e.clientX - merchStartX;
    merchTrack.style.transform = `translate3d(${merchStartTranslate + delta}px,0,0)`;
  });

  function endMerchDrag(e) {
    if (!merchDragging) return;
    merchDragging = false;
    merchTrack.classList.remove('is-dragging');
    merchViewport.classList.remove('is-dragging');
    const delta = e.clientX - merchStartX;
    if (Math.abs(delta) > 55) merchIndex += delta < 0 ? 1 : -1;
    updateMerch();
  }

  merchViewport.addEventListener('pointerup', endMerchDrag);
  merchViewport.addEventListener('pointercancel', endMerchDrag);
  merchViewport.addEventListener('lostpointercapture', () => {
    if (merchDragging) { merchDragging = false; merchTrack.classList.remove('is-dragging'); merchViewport.classList.remove('is-dragging'); updateMerch(); }
  });
  window.addEventListener('resize', () => { buildDots(); updateMerch(); });
  buildDots();
  updateMerch();
}

// Global mouse-tracking luminous lime glass effect.
// Applied to the main visual/content cards without changing layout or click behavior.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  const glowTargets = document.querySelectorAll([
    '.hero-copy',
    '.hero-art',
    '.merch-banner',
    '.feature-list',
    '.download-row',
    '.phones',
    '.product',
    '.download',
    '.events-copy',
    '.events-art-card'
  ].join(','));

  glowTargets.forEach((element) => {
    // The feature list already has its own tuned pointer glow.
    if (element.classList.contains('feature-list')) return;

    element.classList.add('mouse-glow');

    const updateGlow = (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      element.style.setProperty('--glow-x', `${x}px`);
      element.style.setProperty('--glow-y', `${y}px`);
      element.classList.add('is-pointer-active');
    };

    element.addEventListener('pointerenter', updateGlow);
    element.addEventListener('pointermove', updateGlow);
    element.addEventListener('pointerleave', () => {
      element.classList.remove('is-pointer-active');
    });
  });
})();

// Events artwork carousel: autoplay, arrows, pagination and mouse/touch drag.
(() => {
  const stage = document.querySelector('.events-art-card');
  const slides = [...document.querySelectorAll('.event-slide')];
  const dotsWrap = document.getElementById('eventDots');
  const prev = document.querySelector('.event-prev');
  const next = document.querySelector('.event-next');
  const title = document.getElementById('eventTitle');
  const meta = document.getElementById('eventMeta');
  if (!stage || !slides.length || !dotsWrap) return;

  let index = 0;
  let timer = null;
  let startX = 0;
  let dragging = false;
  const duration = 7000;

  slides.forEach((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `event-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Show event ${i + 1}`);
    dot.addEventListener('click', () => show(i));
    dotsWrap.appendChild(dot);
  });

  const dots = [...dotsWrap.querySelectorAll('.event-dot')];

  function show(nextIndex, restart = true) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));

    const active = slides[index];
    if (title) title.textContent = active.dataset.title || '';
    if (meta) meta.textContent = active.dataset.meta || '';
    const ticketBtn = document.getElementById('eventTicketBtn');
    if (ticketBtn && active.dataset.slug) {
      ticketBtn.href = `book-ticket.html?event=${encodeURIComponent(active.dataset.slug)}`;
    }

    if (restart) {
      clearTimeout(timer);
      timer = setTimeout(() => show(index + 1), duration);
    }
  }

  prev?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));

  stage.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.event-arrow') || event.target.closest('.event-dot')) return;
    dragging = true;
    startX = event.clientX;
    stage.setPointerCapture?.(event.pointerId);
    stage.querySelector('.event-slides')?.classList.add('is-dragging');
  });

  stage.addEventListener('pointerup', (event) => {
    if (!dragging) return;
    dragging = false;
    const delta = event.clientX - startX;
    stage.querySelector('.event-slides')?.classList.remove('is-dragging');
    if (Math.abs(delta) > 55) show(index + (delta < 0 ? 1 : -1));
    else show(index);
  });

  stage.addEventListener('pointercancel', () => {
    dragging = false;
    stage.querySelector('.event-slides')?.classList.remove('is-dragging');
    show(index);
  });

  stage.addEventListener('pointerenter', () => clearTimeout(timer));
  stage.addEventListener('pointerleave', () => {
    if (!dragging) {
      clearTimeout(timer);
      timer = setTimeout(() => show(index + 1), duration);
    }
  });

  show(0);
})();
