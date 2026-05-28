  window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', scrollY > 60);
    });

    function toggleMenu() {
      document.getElementById('ham').classList.toggle('open');
      document.getElementById('mobileMenu').classList.toggle('visible');
    }
    function closeMenu() {
      document.getElementById('ham').classList.remove('open');
      document.getElementById('mobileMenu').classList.remove('visible');
    }
    function openBooking(e) {
      if (e) e.preventDefault();
      document.getElementById('bookingOverlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeBooking() {
      document.getElementById('bookingOverlay').classList.remove('open');
      document.body.style.overflow = '';
    }
    function handleOverlayClick(e) {
      if (e.target === document.getElementById('bookingOverlay')) closeBooking();
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBooking(); });

    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({ delay: 0.3 })
      .from('.hero-eyebrow', { opacity: 0, x: -30, duration: 0.7, ease: 'power3.out' })
      .from('.hero-h1',      { opacity: 0, y: 40,  duration: 0.9, ease: 'power3.out' }, '-=0.3')
      .from('.hero-sub',     { opacity: 0, y: 25,  duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .from('.hero-btns',    { opacity: 0, y: 20,  duration: 0.6, ease: 'power2.out' }, '-=0.3')
      .from('.hero-badge',   { opacity: 0, scale: 0.8, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.2')
      .from('.hero-scroll',  { opacity: 0, duration: 0.5 }, '-=0.1');

    gsap.utils.toArray('[data-animate="card"]').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 0, y: 40, duration: 0.7, delay: i * 0.15, ease: 'power3.out'
      });
    });
    gsap.from('[data-animate="img"]', {
      scrollTrigger: { trigger: '#about', start: 'top 80%' },
      opacity: 0, x: -50, duration: 0.9, ease: 'power3.out'
    });
    gsap.from('[data-animate="text"]', {
      scrollTrigger: { trigger: '#about', start: 'top 80%' },
      opacity: 0, x: 40, duration: 0.9, delay: 0.15, ease: 'power3.out'
    });
    gsap.utils.toArray('[data-animate="review"]').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 90%' },
        opacity: 0, y: 30, duration: 0.65, delay: i * 0.12, ease: 'power2.out'
      });
    });

    // Gallery parallax
    gsap.utils.toArray('.gallery-img img').forEach((img, i) => {
      gsap.from(img, {
        scrollTrigger: { trigger: img, start: 'top 95%' },
        opacity: 0, scale: 1.1, duration: 0.8, delay: i * 0.1, ease: 'power2.out'
      });
    });