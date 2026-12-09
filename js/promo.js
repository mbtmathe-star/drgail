/* 2027 promotion pop-up: appears shortly after the homepage loads, blurs the
   page behind it and slides through one banner per promotion on its own. */
(() => {
  const SHOW_AFTER_MS = 2500;   // delay before the banners appear
  const SLIDE_EVERY_MS = 3000;  // time each banner stays before sliding on
  const SEEN_KEY = 'ggmPromo2027Closed';

  try { if (sessionStorage.getItem(SEEN_KEY)) return; } catch (_) {}

  const wa = text => `https://wa.me/27629499166?text=${encodeURIComponent(text)}`;

  const slides = [
    {
      image: 'assets/banner-2027-programmes.jpg',
      alt: 'Dr Gail Motlhaudi-Banda',
      eyebrow: 'GGM Coaching · Unleash Your Greatness',
      title: '2027 GGM Coaching',
      script: 'Programmes',
      tagline: 'Turn Your Purpose into Income!',
      info: `<p class="promo-line">Exclusive Mentorship Programme <span>R650 per month</span></p>
        <p class="promo-line">Premium One-on-One Programme <span>R1400 per month</span></p>
        <p class="promo-line">Speakerpreneur Programme <span>R3000 for 3 months</span></p>
        <p class="promo-line">Blitz Session, one hour once-off <span>R500</span></p>
        <p class="promo-line">Mind Power 4 Teens Camp <span>Enquire for more info</span></p>`,
      link: { label: 'View the programmes', href: 'coaching.html#programmes' },
      whatsapp: "Hi Dr Gail, I'd like more information about the 2027 GGM Coaching Programmes."
    },
    {
      image: 'assets/banner-mentorship-2027.jpg',
      alt: 'Dr Gail Motlhaudi-Banda in academic regalia',
      eyebrow: 'Learn · Grow · Transform',
      title: '2027 Exclusive Mentorship',
      script: 'Programme',
      tagline: 'Weekly group mentorship sessions',
      info: `<p class="promo-text">A group-based mentorship programme to help you gain clarity, develop a growth-oriented mindset and make intentional progress towards your goals.</p>
        <p class="promo-price">R650 <span>per month</span></p>
        <p class="promo-offer">Join before the end of 2026 and pay R600 for your first 6 months!</p>`,
      link: { label: 'Enquire now', href: 'contact.html?type=group-mentorship' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Exclusive Mentorship Programme."
    },
    {
      image: 'assets/banner-speakerpreneur-2027.jpg',
      alt: 'Dr Gail Motlhaudi-Banda holding an SABC News microphone',
      eyebrow: 'Find Your Voice · Build Your Brand · Create Income',
      title: '2027 Speakerpreneur',
      script: 'Programme',
      tagline: 'Weekly sessions',
      info: `<p class="promo-text">For aspiring and emerging speakers who want to turn their knowledge, experience and expertise into a purposeful speaking brand and a sustainable income.</p>
        <p class="promo-price">R3,000 <span>for 3 months</span></p>
        <p class="promo-offer">Step into the spotlight and turn your expertise into income!</p>`,
      link: { label: 'Enquire now', href: 'contact.html?type=speakerpreneur' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Speakerpreneur Programme."
    },
    {
      image: 'assets/banner-vision-board-2027.jpg',
      alt: 'Dr Gail speaking with a microphone',
      eyebrow: 'Bookings Open',
      title: 'Vision Board',
      script: 'Sessions for 2027',
      tagline: 'Plan · Focus · Act · Achieve',
      info: `<p class="promo-text">Turn your dreams into a clear plan for a purposeful and prosperous 2027.</p>
        <p class="promo-text promo-for">For corporates, social groups, book clubs, individuals and more.</p>`,
      link: { label: 'Book a session', href: 'contact.html?type=vision-board' },
      whatsapp: "Hi Dr Gail, I'd like to book a Vision Board Session for 2027."
    }
  ];

  const slideMarkup = (s, i) => `
    <article class="promo-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${s.title} ${s.script}">
      <div class="promo-photo"><img src="${s.image}" alt="${s.alt}"></div>
      <div class="promo-content">
        <p class="promo-eyebrow">${s.eyebrow}</p>
        <h2 class="promo-title">${s.title} <em>${s.script}</em></h2>
        <p class="promo-tagline">${s.tagline}</p>
        ${s.info}
        <p class="promo-contact"><a class="promo-cta" href="${s.link.href}">${s.link.label}</a> <span>or WhatsApp</span> <a href="${wa(s.whatsapp)}" target="_blank" rel="noopener">062 949 9166</a></p>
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
  let index = 0, timer = null, lastFocus = null;

  // Always keeps sliding on its own; clicking an arrow or dot just restarts the countdown.
  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), SLIDE_EVERY_MS);
  }
  function open() {
    if (document.body.classList.contains('enquiry-modal-open')) return;
    lastFocus = document.activeElement;
    document.body.appendChild(overlay);
    document.body.classList.add('promo-open');
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
    go(0);
    fit();
    document.fonts?.ready.then(fit);
    document.addEventListener('keydown', onKey);
  }
  // Shrink the whole banner (photo, text and button together) so all of it fits the screen.
  function fit() {
    box.style.setProperty('--promo-scale', 1);
    const h = box.offsetHeight, w = box.offsetWidth;
    const scale = Math.min(1, (window.innerHeight - 40) / h, (window.innerWidth - 24) / w);
    box.style.setProperty('--promo-scale', scale.toFixed(3));
  }
  window.addEventListener('resize', () => { if (overlay.isConnected) fit(); });
  overlay.querySelectorAll('img').forEach(img => img.addEventListener('load', () => overlay.isConnected && fit()));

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
    if (e.target === overlay) close();                  // click on the blurred page
    else if (e.target.closest('.promo-contact a')) close(); // link hands over to form / WhatsApp
  });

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
