(() => {
  const nav = document.querySelector('.site-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const dropdown = document.querySelector('.dropdown');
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
      const open = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', String(open));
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
    });
  });

  document.querySelectorAll('.reservation-form').forEach((form) => {
    const eventSelect = form.querySelector('[name="event"]');
    const defaultEvent = form.dataset.defaultEvent;
    if (eventSelect && defaultEvent) eventSelect.value = defaultEvent;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const eventType = String(data.get('event') || '').trim();
      const date = String(data.get('date') || '').trim();
      const guests = String(data.get('guests') || '').trim();
      const message = String(data.get('message') || '').trim();

      const text = [
        'Merhaba N&G Catering, rezervasyon talebinde bulunmak istiyorum.',
        '',
        `Ad Soyad: ${name}`,
        `Telefon: ${phone}`,
        `Talep: ${eventType}`,
        `Tarih: ${date || 'Belirtilmedi'}`,
        `Kişi Sayısı: ${guests || 'Belirtilmedi'}`,
        '',
        'Mesajım:',
        message
      ].join('\n');

      const whatsappUrl = `https://wa.me/905340532730?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });
})();
