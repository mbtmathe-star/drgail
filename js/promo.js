/* 2027 promotion pop-up: appears shortly after the homepage loads, blurs the
   page behind it and rotates through one banner per promotion. */
(() => {
  const SHOW_AFTER_MS = 2500;   // delay before the banners appear
  const SLIDE_EVERY_MS = 3000;  // time each banner stays before sliding on
  const SEEN_KEY = 'ggmPromo2027Closed';

  try { if (sessionStorage.getItem(SEEN_KEY)) return; } catch (_) {}

  const wa = text => `https://wa.me/27629499166?text=${encodeURIComponent(text)}`;

  const slides = [
    {
      theme: 'overview',
      image: 'assets/banner-2027-programmes.jpg',
      alt: 'Dr Gail Motlhaudi-Banda',
      kicker: 'Now Enrolling · 2027',
      title: '2027 GGM Coaching',
      script: 'Programmes',
      tagline: 'Turn Your Purpose into Income!',
      body: `<ul class="promo-mini-prices">
          <li><b>R650</b><span>Exclusive Mentorship<small>per month · weekly group</small></span></li>
          <li><b>R1400</b><span>Premium Programme<small>per month · one-on-one</small></span></li>
          <li><b>R3000</b><span>Speakerpreneur<small>for 3 months · weekly</small></span></li>
          <li><b>R500</b><span>Blitz Session<small>1 hour · once-off</small></span></li>
        </ul>
        <p class="promo-note">Mind Power 4 Teens Camp: enquire for more info</p>`,
      cta: { label: 'View Programmes', href: 'coaching.html#programmes' },
      whatsapp: "Hi Dr Gail, I'd like more information about the 2027 GGM Coaching Programmes."
    },
    {
      theme: 'mentorship',
      image: 'assets/banner-mentorship-2027.jpg',
      alt: 'Dr Gail Motlhaudi-Banda in academic regalia',
      kicker: '2027 · Group Mentorship',
      title: 'Exclusive Mentorship',
      script: 'Programme',
      tagline: 'Learn • Grow • Transform',
      body: `<p class="promo-lead">Weekly group mentorship to gain clarity, build a growth mindset and make intentional progress towards your goals.</p>
        <div class="promo-price"><b>R650</b><span>per month</span></div>
        <p class="promo-ribbon">Join before end of 2026 and pay <b>R600</b> for your first 6 months!</p>`,
      cta: { label: 'Enquire Now', href: 'contact.html?type=group-mentorship' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Exclusive Mentorship Programme."
    },
    {
      theme: 'speakerpreneur',
      image: 'assets/banner-speakerpreneur-2027.jpg',
      alt: 'Dr Gail Motlhaudi-Banda holding an SABC News microphone',
      kicker: '2027 · Speaker Development',
      title: 'Speakerpreneur',
      script: 'Programme',
      tagline: 'Find Your Voice. Build Your Brand. Create Income.',
      body: `<p class="promo-lead">Turn your knowledge, experience and expertise into a purposeful speaking brand and a sustainable income.</p>
        <div class="promo-price"><b>R3,000</b><span>for 3 months<br>weekly sessions</span></div>`,
      cta: { label: 'Step Into the Spotlight', href: 'contact.html?type=speakerpreneur' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Speakerpreneur Programme."
    },
    {
      theme: 'vision',
      image: 'assets/banner-vision-board-2027.jpg',
      alt: 'Dr Gail speaking with a microphone',
      kicker: 'Bookings Open · 2027',
      title: 'Vision Board',
      script: 'Sessions',
      tagline: 'Plan • Focus • Act • Achieve',
      body: `<p class="promo-lead">Turn your dreams into a clear plan for a purposeful and prosperous 2027.</p>
        <div class="promo-chips"><span>Corporates</span><span>Social Groups</span><span>Book Clubs</span><span>Individuals</span></div>`,
      cta: { label: 'Book a Session', href: 'contact.html?type=vision-board' },
      whatsapp: "Hi Dr Gail, I'd like to book a Vision Board Session for 2027."
    }
  ];

  const slideMarkup = (s, i) => `
    <article class="promo-slide promo-${s.theme}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${s.title} ${s.script}">
      <div class="promo-photo"><img src="${s.image}" alt="${s.alt}"${i ? ' loading="lazy"' : ''}></div>
      <div class="promo-content">
        <span class="promo-kicker">${s.kicker}</span>
        <h2 class="promo-title">${s.title} <em>${s.script}</em></h2>
        <p class="promo-tagline">${s.tagline}</p>
        ${s.body}
        <div class="promo-buttons">
          <a class="btn btn-primary" href="${s.cta.href}">${s.cta.label}</a>
          <a class="btn promo-wa" href="${wa(s.whatsapp)}" target="_blank" rel="noopener">WhatsApp 062 949 9166</a>
        </div>
      </div>
    </article>`;

  const overlay = document.createElement('div');
  overlay.className = 'promo-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '2027 GGM Coaching promotions');
  overlay.innerHTML = `
    <div class="promo-box" aria-roledescription="carousel">
      <button class="promo-close" type="button" aria-label="Close promotions">&times;</button>
      <div class="promo-viewport"><div class="promo-track">${slides.map(slideMarkup).join('')}</div></div>
      <button class="promo-arrow promo-prev" type="button" aria-label="Previous banner">&#8249;</button>
      <button class="promo-arrow promo-next" type="button" aria-label="Next banner">&#8250;</button>
      <div class="promo-dots">${slides.map((_, i) => `<button type="button" aria-label="Show banner ${i + 1}"></button>`).join('')}</div>
    </div>`;

  const box = overlay.querySelector('.promo-box');
  const track = overlay.querySelector('.promo-track');
  const dots = [...overlay.querySelectorAll('.promo-dots button')];
  let index = 0, timer = null, paused = false, lastFocus = null;

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
    restart();
  }
  function restart() {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => go(index + 1), SLIDE_EVERY_MS);
  }
  function open() {
    if (document.body.classList.contains('enquiry-modal-open')) return;
    lastFocus = document.activeElement;
    document.body.appendChild(overlay);
    document.body.classList.add('promo-open');
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
    go(0);
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.promo-close').focus({ preventScroll: true });
  }
  function close() {
    clearInterval(timer);
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (_) {}
    overlay.classList.remove('is-visible');
    document.body.classList.remove('promo-open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => overlay.remove(), 350);
    if (!document.body.classList.contains('enquiry-modal-open')) lastFocus?.focus?.({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(index + 1);
    else if (e.key === 'ArrowLeft') go(index - 1);
  }

  overlay.querySelector('.promo-next').addEventListener('click', () => go(index + 1));
  overlay.querySelector('.promo-prev').addEventListener('click', () => go(index - 1));
  overlay.querySelector('.promo-close').addEventListener('click', close);
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  overlay.addEventListener('click', e => {
    if (e.target === overlay) close();                 // click on the blurred page
    else if (e.target.closest('.promo-buttons a')) close(); // CTA hands over to form / WhatsApp
  });
  box.addEventListener('mouseenter', () => { paused = true; restart(); });
  box.addEventListener('mouseleave', () => { paused = false; restart(); });

  let touchX = null;
  box.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  setTimeout(open, SHOW_AFTER_MS);
})();
