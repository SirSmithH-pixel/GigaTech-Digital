/**
 * GigaTech Digital - Script Interactivo
 * Control de navegación móvil, acordeón FAQ, widget flotante de WhatsApp y efectos de scroll.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. AÑO AUTOMÁTICO EN EL FOOTER
  // -------------------------------------------------------------------------
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------------------------
  // 2. MENÚ MÓVIL ACCESIBLE
  // -------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle && navMenu) {
    const toggleMenu = (openState) => {
      const isOpen = openState !== undefined ? openState : !navMenu.classList.contains('open');
      navMenu.classList.toggle('open', isOpen);
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      
      if (isOpen) {
        document.body.style.overflow = 'hidden'; // Evitar scroll de fondo en móvil
      } else {
        document.body.style.overflow = '';
      }
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Cerrar al hacer clic en un enlace de navegación
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMenu(false);
        }
      });
    });

    // Cerrar al hacer clic fuera del menú móvil
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Cerrar con la tecla ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3. CAMBIO DE ESTILO DEL ENCABEZADO AL HACER SCROLL
  // -------------------------------------------------------------------------
  const header = document.getElementById('header');
  if (header) {
    const handleScrollHeader = () => {
      if (window.scrollY > 30) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    };

    window.addEventListener('scroll', handleScrollHeader, { passive: true });
    handleScrollHeader(); // Ejecutar al cargar
  }

  // -------------------------------------------------------------------------
  // 4. SCROLLSPY (INDICADOR DE SECCIÓN ACTIVA EN EL MENÚ)
  // -------------------------------------------------------------------------
  const sections = document.querySelectorAll('main > section[id], main[id]');
  if (sections.length > 0 && navLinks.length > 0) {
    const onScrollSpy = () => {
      const scrollY = window.pageYOffset;

      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', onScrollSpy, { passive: true });
  }

  // -------------------------------------------------------------------------
  // 5. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
  // -------------------------------------------------------------------------
  const faqTriggers = document.querySelectorAll('.faq-item__trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const currentItem = trigger.closest('.faq-item');
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const content = currentItem.querySelector('.faq-item__content');

      // Cerrar otros elementos abiertos (comportamiento de acordeón limpio)
      document.querySelectorAll('.faq-item').forEach((item) => {
        if (item !== currentItem && item.classList.contains('active')) {
          item.classList.remove('active');
          const btn = item.querySelector('.faq-item__trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
          const panel = item.querySelector('.faq-item__content');
          if (panel) panel.style.maxHeight = null;
        }
      });

      // Alternar el actual
      if (!isExpanded) {
        currentItem.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = `${content.scrollHeight + 32}px`;
      } else {
        currentItem.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = null;
      }
    });
  });

  // -------------------------------------------------------------------------
  // 6. WIDGET FLOTANTE DE WHATSAPP (BOTÓN + MINI CHAT)
  // -------------------------------------------------------------------------
  const waTrigger = document.getElementById('wa-float-trigger');
  const waPopup = document.getElementById('wa-popup');
  const waCloseBtn = document.getElementById('wa-popup-close');
  const waBadge = document.querySelector('.wa-float-btn__badge');
  const waTimeEl = document.getElementById('wa-bubble-time');

  // Ajustar hora local en el mensaje del popup
  if (waTimeEl) {
    const now = new Date();
    waTimeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  if (waTrigger && waPopup) {
    const toggleWaPopup = (openState) => {
      const isHidden = waPopup.hasAttribute('hidden');
      const shouldOpen = openState !== undefined ? openState : isHidden;

      if (shouldOpen) {
        waPopup.removeAttribute('hidden');
        waTrigger.setAttribute('aria-expanded', 'true');
        // Ocultar badge de nuevo mensaje al abrir
        if (waBadge) {
          waBadge.style.display = 'none';
        }
      } else {
        waPopup.setAttribute('hidden', '');
        waTrigger.setAttribute('aria-expanded', 'false');
      }
    };

    waTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWaPopup();
    });

    if (waCloseBtn) {
      waCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWaPopup(false);
      });
    }

    // Cerrar al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (!waPopup.hasAttribute('hidden') && !waPopup.contains(e.target) && !waTrigger.contains(e.target)) {
        toggleWaPopup(false);
      }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !waPopup.hasAttribute('hidden')) {
        toggleWaPopup(false);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 7. FEEDBACK AL HACER CLIC EN ENLACES DE WHATSAPP
  // -------------------------------------------------------------------------
  const waLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
  waLinks.forEach((link) => {
    link.addEventListener('click', () => {
      // Pequeño efecto táctil de pulsación
      link.style.transform = 'scale(0.97)';
      setTimeout(() => {
        link.style.transform = '';
      }, 150);
    });
  });
});
