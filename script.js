(() => {
  const nav = document.querySelector('.site-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const dropdown = document.querySelector('.dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const nested = document.querySelector('.nested-dropdown');
  const nestedToggle = document.querySelector('.nested-toggle');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      menuToggle.textContent = open ? '×' : '☰';
    });
  }

  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener('click', () => {
      const open = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', String(open));
    });
  }

  if (nested && nestedToggle) {
    nestedToggle.addEventListener('click', () => {
      const open = nested.classList.toggle('open');
      nestedToggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav) nav.classList.remove('is-open');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Menüyü aç');
        menuToggle.textContent = '☰';
      }
      if (dropdown) dropdown.classList.remove('open');
      if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
      if (nested) nested.classList.remove('open');
      if (nestedToggle) nestedToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.reservation-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const service = String(data.get('event') || '').trim();
      const date = String(data.get('date') || '').trim();
      const quantity = String(data.get('guests') || '').trim();
      const message = String(data.get('message') || '').trim();
      const text = [
        'Merhaba N&G Ev Tadında, bilgi ve sipariş/rezervasyon talebinde bulunmak istiyorum.',
        '', `Ad Soyad: ${name}`, `Telefon: ${phone}`, `Hizmet: ${service}`,
        `Tarih: ${date || 'Belirtilmedi'}`, `Kişi / Porsiyon: ${quantity || 'Belirtilmedi'}`,
        '', 'Mesajım:', message
      ].join('\n');
      const whatsappUrl = `https://wa.me/905340532730?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });

  document.querySelectorAll('.year').forEach((el) => el.textContent = new Date().getFullYear());
})();
