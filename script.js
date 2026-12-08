(() => {
  const nav = document.querySelector('.site-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');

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
      const open = dropdown.classList.toggle('is-open');
      dropdownToggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav) nav.classList.remove('is-open');
      if (dropdown) dropdown.classList.remove('is-open');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Menüyü aç');
        menuToggle.textContent = '☰';
      }
      if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.reservation-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const product = String(data.get('event') || '').trim();
      const date = String(data.get('date') || '').trim();
      const quantity = String(data.get('quantity') || '').trim();
      const message = String(data.get('message') || '').trim();
      const text = [
        'Merhaba N&G Ev Tadında, sipariş / rezervasyon talebinde bulunmak istiyorum.',
        '',
        `Ad Soyad: ${name}`,
        `Telefon: ${phone}`,
        `Talep: ${product}`,
        `İstenen Tarih: ${date || 'Belirtilmedi'}`,
        `Kişi / Adet: ${quantity || 'Belirtilmedi'}`,
        '',
        'Mesajım:',
        message
      ].join('\n');
      const whatsappUrl = `https://wa.me/905340532730?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });

  document.querySelectorAll('.year').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
