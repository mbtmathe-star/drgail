/* 2027 promotion pop-up: appears shortly after the homepage loads, blurs the
   page behind it and slides through one banner per promotion on its own. */
(() => {
  const SHOW_AFTER_MS = 2500;   // delay before the banners appear
  const SLIDE_EVERY_MS = 3000;  // time each banner stays before sliding on
  const SEEN_KEY = 'ggmPromo2027Closed';

  try { if (sessionStorage.getItem(SEEN_KEY)) return; } catch (_) {}

  const wa = text => `https://wa.me/27629499166?text=${encodeURIComponent(text)}`;

  const NAME = 'Dr Gail Motlhaudi-Banda · Purpose &amp; Entrepreneurial Mindset Coach';
  const BANK = 'Banking details: ABSA 410 759 1978';
  const list = items => `<ul class="promo-list">${items.map(t => `<li>${t}</li>`).join('')}</ul>`;

  const slides = [
    {
      image: 'assets/banner-2027-programmes.jpg',
      alt: 'Dr Gail Motlhaudi-Banda',
      eyebrow: 'GGM Coaching · Unleash Your Greatness',
      title: '2027 GGM Coaching',
      script: 'Programmes',
      tagline: 'Turn Your Purpose into Income!',
      info: `<div class="promo-lines">
          <p><strong>Exclusive Mentorship Programme</strong> weekly group session <span>R650 per month</span><small>Join before end of 2026 and pay R600 for the first 6 months</small></p>
          <p><strong>Premium Programme</strong> personalised one-on-one coaching, weekly sessions <span>R1400 per month</span></p>
          <p><strong>Speakerpreneur Programme</strong> weekly session <span>R3000 for 3 months</span></p>
          <p><strong>Blitz Session</strong> one hour, once-off, one-on-one consultation <span>R500</span></p>
          <p><strong>Mind Power 4 Teens Camp</strong> <span>Inquire for more info</span></p>
        </div>`,
      link: { label: 'View the programmes', href: 'coaching.html#programmes' },
      whatsapp: "Hi Dr Gail, I'd like more information about the 2027 GGM Coaching Programmes.",
      footer: `${NAME} · ${BANK}`
    },
    {
      image: 'assets/banner-mentorship-2027.jpg',
      alt: 'Dr Gail Motlhaudi-Banda in academic regalia',
      eyebrow: 'Learn · Grow · Transform',
      title: '2027 Exclusive Mentorship',
      script: 'Programme',
      info: `<p class="promo-text">A group-based transformational mentorship programme designed to help you gain clarity, develop a growth-oriented mindset and make intentional progress towards your goals.</p>
        <p class="promo-label">What it entails:</p>
        ${list(['Weekly interactive group mentorship sessions', 'Personal development and mindset transformation', 'Discovering purpose, vision and direction', 'Building discipline, accountability and positive habits', 'Entrepreneurial thinking and turning ideas into action', 'Boosting confidence and overcoming limiting beliefs', 'A supportive community for growth and success'])}
        <p class="promo-price">R650 <span>per month</span> <em>Join before end of 2026 and pay R600 for the first 6 months!</em></p>
        <p class="promo-offer">Invest in yourself… because your future matters!</p>`,
      link: { label: 'Enquire now', href: 'contact.html?type=group-mentorship' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Exclusive Mentorship Programme.",
      footer: `${NAME} · ${BANK}`
    },
    {
      image: 'assets/banner-speakerpreneur-2027.jpg',
      pos: '80% center',
      alt: 'Dr Gail Motlhaudi-Banda holding an SABC News microphone',
      eyebrow: 'Find Your Voice · Build Your Brand · Create Income',
      title: '2027 Speakerpreneur',
      script: 'Programme',
      info: `<p class="promo-text">A development programme for aspiring and emerging speakers who want to transform their knowledge, experiences and expertise into a purposeful speaking brand and potentially a sustainable income-generating venture.</p>
        <p class="promo-label">What it entails:</p>
        ${list(['Discover your unique voice, message and niche', 'Develop your personal brand as a speaker', 'Build confidence and enhance your presentation skills', 'Create impactful speeches and presentations', 'Engage your audience and tell your story with power', 'Identify speaking opportunities and position yourself in the market', 'Learn the business of speaking: pricing and monetisation'])}
        <p class="promo-price">R3,000 <span>for 3 months (weekly sessions)</span></p>
        <p class="promo-offer">Step into the spotlight and turn your expertise into income!</p>`,
      link: { label: 'Enquire now', href: 'contact.html?type=speakerpreneur' },
      whatsapp: "Hi Dr Gail, I'd like to join the 2027 Speakerpreneur Programme.",
      footer: `${NAME} · ${BANK}`
    },
    {
      image: 'assets/banner-vision-board-2027.jpg',
      alt: 'Dr Gail speaking with a microphone',
      eyebrow: 'Bookings Open',
      title: 'Vision Board',
      script: 'Sessions for 2027',
      info: `<p class="promo-text">Turn your dreams into a clear plan for a purposeful and prosperous 2027!</p>
        <p class="promo-text"><strong>For:</strong> Corporates · Social Groups · Book Clubs · Individuals and more…</p>
        <p class="promo-label">What to expect:</p>
        ${list(['Create a powerful vision for 2027', 'Set intentional goals', 'Design a step-by-step action plan', 'Get inspired, motivated and aligned with your purpose'])}
        <p class="promo-offer">Plan · Focus · Act · Achieve</p>`,
      link: { label: 'Book a session', href: 'contact.html?type=vision-board' },
      whatsapp: "Hi Dr Gail, I'd like to book a Vision Board Session for 2027.",
      footer: 'Dr Gail · Purpose &amp; Entrepreneurial Mindset Coach · Visit www.drgail.co.za for bookings'
    }
  ];

  const slideMarkup = (s, i) => `
    <article class="promo-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${s.title} ${s.script}">
      <div class="promo-photo"><img src="${s.image}" alt="${s.alt}" style="object-position:${s.pos || 'center center'}"></div>
      <div class="promo-content">
        <p class="promo-eyebrow">${s.eyebrow}</p>
        <h2 class="promo-title">${s.title} <em>${s.script}</em></h2>
        ${s.tagline ? `<p class="promo-tagline">${s.tagline}</p>` : ''}
        ${s.info}
        <p class="promo-contact"><a class="promo-cta" href="${s.link.href}">${s.link.label}</a> <span>or WhatsApp</span> <a href="${wa(s.whatsapp)}" target="_blank" rel="noopener">062 949 9166</a> <span>· www.drgail.co.za</span></p>
        <p class="promo-footer">${s.footer}</p>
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
    const byHeight = (window.innerHeight - 40) / h;
    // On phones the banner scrolls inside instead, so the text never gets too small to read.
    const scale = Math.min(1, (window.innerWidth - 24) / w, window.innerWidth <= 700 ? 1 : Math.max(byHeight, 0.72));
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
