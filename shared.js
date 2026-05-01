/* ─────────────────────────────────────────────────────────────
   shared.js  —  injects nav + footer into every page
   ───────────────────────────────────────────────────────────── */

(function () {
  const NAV_LINKS = [
    { label: 'Home',         href: 'index.html',    key: 'home'      },
    { label: 'Services',     href: 'services.html', key: 'services'  },
    { label: 'Doctors',      href: 'doctors.html',  key: 'doctors'   },
    { label: 'Patient Info', href: 'patients.html', key: 'patients'  },
    { label: 'Contact',      href: 'contact.html',  key: 'contact'   },
  ];

  /* Determine which nav item is active from <body data-page="key"> */
  const currentPage = document.body.dataset.page || 'home';

  /* ── Build nav links HTML ───────────────────────────────── */
  const desktopLinks = NAV_LINKS.map(({ label, href, key }) => {
    const active = key === currentPage;
    return active
      ? `<a href="${href}" class="nav-link px-3 py-2 rounded text-primary border-b-2 border-primary font-semibold text-sm transition-all duration-200">${label}</a>`
      : `<a href="${href}" class="nav-link px-3 py-2 rounded text-slate-600 hover:text-primary hover:bg-surface-container-low font-medium text-sm transition-all duration-200">${label}</a>`;
  }).join('');

  const mobileLinks = NAV_LINKS.map(({ label, href, key }) => {
    const active = key === currentPage;
    return `<a href="${href}" class="py-3 px-3 rounded ${active ? 'text-primary font-semibold' : 'text-slate-600 font-medium'} text-sm hover:text-primary transition-colors border-b border-slate-50" onclick="closeMobileMenu()">${label}</a>`;
  }).join('');

  /* ── Inject nav ─────────────────────────────────────────── */
  const navHTML = `
<nav id="navbar" class="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-shadow duration-300">
  <div class="max-w-[1280px] mx-auto px-6 md:px-8 w-full flex justify-between items-center h-[72px] md:h-20">
    <a href="index.html" class="flex items-center gap-2 group shrink-0">
      <span class="material-symbols-outlined fill-icon text-3xl text-primary group-hover:scale-110 transition-transform">dentistry</span>
      <span class="text-lg md:text-xl font-bold tracking-tight text-primary font-display">Dr. Sara Dental Clinic</span>
    </a>
    <div class="hidden md:flex items-center gap-1">${desktopLinks}</div>
    <div class="flex items-center gap-2 md:gap-3">
      <button id="lang-toggle" aria-label="Switch language"
        class="p-2 rounded text-primary hover:bg-surface-container-low transition-colors flex items-center gap-1 text-sm font-semibold">
        <span class="material-symbols-outlined text-xl">language</span>
        <span class="hidden md:inline" id="lang-label">عربي</span>
      </button>
      <a href="contact.html"
        class="hidden sm:inline-flex items-center gap-2 bg-primary text-on-primary font-semibold text-sm px-5 py-2.5 rounded hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 ambient-shadow">
        <span class="material-symbols-outlined text-base">calendar_month</span>Book Appointment
      </a>
      <button id="menu-toggle" aria-label="Open menu" class="md:hidden p-2 text-primary">
        <span class="material-symbols-outlined text-3xl" id="menu-icon">menu</span>
      </button>
    </div>
  </div>
  <div id="mobile-menu" class="md:hidden bg-white border-t border-slate-100">
    <div class="flex flex-col px-6 py-4 gap-1">
      ${mobileLinks}
      <a href="contact.html"
        class="mt-3 flex items-center justify-center gap-2 bg-primary text-on-primary py-3 px-6 rounded text-sm font-semibold"
        onclick="closeMobileMenu()">
        <span class="material-symbols-outlined text-base">calendar_month</span>Book Appointment
      </a>
    </div>
  </div>
</nav>`;

  /* ── Inject footer ─────────────────────────────────────── */
  const footerHTML = `
<footer class="bg-slate-50 border-t border-slate-200">
  <div class="max-w-[1280px] mx-auto px-6 md:px-8 py-14">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
      <div class="sm:col-span-2 lg:col-span-1">
        <div class="flex items-center gap-2 text-primary font-bold text-lg font-display mb-4">
          <span class="material-symbols-outlined fill-icon text-2xl">dentistry</span>Dr. Sara Dental Clinic
        </div>
        <p class="text-sm text-slate-500 leading-relaxed mb-5">Providing world-class dental care with a holistic approach to wellness in Dubai.</p>
        <div class="flex gap-3">
          <a href="#" aria-label="Instagram" class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all duration-200"><span class="material-symbols-outlined text-base">photo_camera</span></a>
          <a href="#" aria-label="WhatsApp" class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all duration-200"><span class="material-symbols-outlined text-base">chat</span></a>
          <a href="contact.html" aria-label="Phone" class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all duration-200"><span class="material-symbols-outlined text-base">call</span></a>
        </div>
      </div>
      <div>
        <h4 class="font-semibold text-primary mb-4 text-sm uppercase tracking-wide">Services</h4>
        <ul class="space-y-2.5 text-sm text-slate-500">
          <li><a href="services.html" class="hover:text-primary transition-colors">General Dentistry</a></li>
          <li><a href="services.html" class="hover:text-primary transition-colors">Cosmetic Dentistry</a></li>
          <li><a href="services.html" class="hover:text-primary transition-colors">Dental Implants</a></li>
          <li><a href="services.html" class="hover:text-primary transition-colors">Orthodontics</a></li>
          <li><a href="services.html" class="hover:text-primary transition-colors">Emergency Care</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-primary mb-4 text-sm uppercase tracking-wide">Information</h4>
        <ul class="space-y-2.5 text-sm text-slate-500">
          <li><a href="patients.html" class="hover:text-primary transition-colors">Patient Info</a></li>
          <li><a href="patients.html#faq" class="hover:text-primary transition-colors">FAQs</a></li>
          <li><a href="doctors.html" class="hover:text-primary transition-colors">Our Doctors</a></li>
          <li><a href="#" class="hover:text-primary transition-colors">Privacy Policy</a></li>
          <li><a href="contact.html" class="hover:text-primary transition-colors">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-primary mb-4 text-sm uppercase tracking-wide">Language</h4>
        <div class="flex gap-3 mb-6">
          <button id="footer-en" onclick="setLang('en')" class="text-sm font-semibold text-primary">English</button>
          <span class="text-slate-300">|</span>
          <button id="footer-ar" onclick="setLang('ar')" class="text-sm text-slate-400 hover:text-primary transition-colors">العربية</button>
        </div>
        <div class="p-4 bg-surface-container-low rounded-lg">
          <p class="text-xs text-on-surface-variant mb-2 font-medium">Working Hours</p>
          <p class="text-xs text-on-surface-variant leading-relaxed">Mon – Sat: 9 AM – 8 PM<br/>Sun: Emergency Only</p>
        </div>
      </div>
    </div>
    <div class="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
      <p class="text-sm text-slate-400">© 2025 Dr. Sara Dental Clinic. Excellence in Dental Care, Dubai.</p>
      <p class="text-xs text-slate-300">All rights reserved · DHA Licensed</p>
    </div>
  </div>
</footer>`;

  /* ── Mount ──────────────────────────────────────────────── */
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* ── Mobile menu behaviour ──────────────────────────────── */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon   = document.getElementById('menu-icon');

  menuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuIcon.textContent = open ? 'close' : 'menu';
  });

  window.closeMobileMenu = function () {
    mobileMenu.classList.remove('open');
    menuIcon.textContent = 'menu';
  };

  /* ── Navbar shadow on scroll ────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 10
      ? '0 4px 24px rgba(0,96,101,0.08)' : '';
  });

  /* ── Language toggle ────────────────────────────────────── */
  let currentLang = 'en';

  window.setLang = function (lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.getElementById('lang-label').textContent = isAr ? 'English' : 'عربي';
    const en = document.getElementById('footer-en');
    const ar = document.getElementById('footer-ar');
    if (en && ar) {
      en.className = isAr ? 'text-sm text-slate-400 hover:text-primary transition-colors' : 'text-sm font-semibold text-primary';
      ar.className = isAr ? 'text-sm font-semibold text-primary' : 'text-sm text-slate-400 hover:text-primary transition-colors';
    }
  };

  document.getElementById('lang-toggle').addEventListener('click', () => {
    setLang(currentLang === 'en' ? 'ar' : 'en');
  });

  /* ── Scroll-reveal ──────────────────────────────────────── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
