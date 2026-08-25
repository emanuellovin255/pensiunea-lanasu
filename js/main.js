/* =============================================================
   Pensiunea LA NAȘU — comportament interfață
   Vanilla JS, fără dependențe.
   ============================================================= */
(function () {
  'use strict';

  /* --- Meniu mobil ------------------------------------------------------ */
  function initMeniu() {
    var buton = document.querySelector('.meniu-buton');
    var nav = document.querySelector('.nav');
    if (!buton || !nav) return;

    function inchide() {
      buton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('este-deschis');
    }

    buton.addEventListener('click', function () {
      var deschis = buton.getAttribute('aria-expanded') === 'true';
      buton.setAttribute('aria-expanded', String(!deschis));
      nav.classList.toggle('este-deschis', !deschis);
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('.nav__link')) inchide();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') inchide();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) inchide();
    });
  }

  /* --- Umbră antet la derulare ------------------------------------------ */
  function initAntet() {
    var antet = document.querySelector('.antet');
    if (!antet) return;
    function actualizeaza() {
      antet.classList.toggle('este-lipit', window.scrollY > 8);
    }
    actualizeaza();
    window.addEventListener('scroll', actualizeaza, { passive: true });
  }

  /* --- Apariție la derulare --------------------------------------------- */
  function initReveal() {
    var elemente = document.querySelectorAll('.reveal');
    if (!elemente.length) return;

    var reduceMiscarea = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMiscarea || !('IntersectionObserver' in window)) {
      elemente.forEach(function (el) { el.classList.add('este-vizibil'); });
      return;
    }

    var observator = new IntersectionObserver(function (intrari) {
      intrari.forEach(function (intrare) {
        if (intrare.isIntersecting) {
          intrare.target.classList.add('este-vizibil');
          observator.unobserve(intrare.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elemente.forEach(function (el) { observator.observe(el); });
  }

  /* --- Filtrare galerie -------------------------------------------------- */
  function initFiltre() {
    var filtre = document.querySelectorAll('.filtru');
    var itemi = document.querySelectorAll('.galerie__item');
    if (!filtre.length || !itemi.length) return;

    filtre.forEach(function (filtru) {
      filtru.addEventListener('click', function () {
        var categorie = filtru.dataset.filtru;

        filtre.forEach(function (f) {
          f.setAttribute('aria-pressed', String(f === filtru));
        });

        itemi.forEach(function (item) {
          var potrivire = categorie === 'toate' || item.dataset.categorie === categorie;
          item.hidden = !potrivire;
        });

        if (window.__lightbox) window.__lightbox.reindexeaza();
      });
    });
  }

  /* --- Lightbox ---------------------------------------------------------- */
  function initLightbox() {
    var itemi = Array.prototype.slice.call(document.querySelectorAll('.galerie__item'));
    if (!itemi.length) return;

    var cutie = document.querySelector('.lightbox');
    if (!cutie) return;

    var imagine = cutie.querySelector('.lightbox__imagine');
    var legenda = cutie.querySelector('.lightbox__legenda');
    var btnInchide = cutie.querySelector('.lightbox__inchide');
    var btnPrev = cutie.querySelector('.lightbox__prev');
    var btnNext = cutie.querySelector('.lightbox__next');

    var vizibile = itemi.slice();
    var indexCurent = 0;
    var elementAnterior = null;

    function reindexeaza() {
      vizibile = itemi.filter(function (i) { return !i.hidden; });
    }

    function arata(index) {
      if (!vizibile.length) return;
      indexCurent = (index + vizibile.length) % vizibile.length;
      var item = vizibile[indexCurent];
      var sursa = item.dataset.mare || item.querySelector('img').src;
      var text = item.querySelector('img').alt || '';
      imagine.src = sursa;
      imagine.alt = text;
      legenda.textContent = text + '  ·  ' + (indexCurent + 1) + ' / ' + vizibile.length;
    }

    function deschide(item) {
      reindexeaza();
      elementAnterior = document.activeElement;
      var index = vizibile.indexOf(item);
      arata(index === -1 ? 0 : index);
      cutie.classList.add('este-deschis');
      cutie.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      btnInchide.focus();
    }

    function inchide() {
      cutie.classList.remove('este-deschis');
      cutie.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (elementAnterior) elementAnterior.focus();
    }

    itemi.forEach(function (item) {
      item.addEventListener('click', function () { deschide(item); });
    });

    btnInchide.addEventListener('click', inchide);
    btnPrev.addEventListener('click', function () { arata(indexCurent - 1); });
    btnNext.addEventListener('click', function () { arata(indexCurent + 1); });

    cutie.addEventListener('click', function (e) {
      if (e.target === cutie) inchide();
    });

    document.addEventListener('keydown', function (e) {
      if (!cutie.classList.contains('este-deschis')) return;
      if (e.key === 'Escape') inchide();
      if (e.key === 'ArrowLeft') arata(indexCurent - 1);
      if (e.key === 'ArrowRight') arata(indexCurent + 1);
      if (e.key === 'Tab') {
        var focusabile = [btnInchide, btnPrev, btnNext];
        var pozitie = focusabile.indexOf(document.activeElement);
        e.preventDefault();
        var urmator = e.shiftKey ? pozitie - 1 : pozitie + 1;
        focusabile[(urmator + focusabile.length) % focusabile.length].focus();
      }
    });

    /* Navigare prin glisare pe mobil */
    var xStart = null;
    cutie.addEventListener('touchstart', function (e) {
      xStart = e.changedTouches[0].clientX;
    }, { passive: true });
    cutie.addEventListener('touchend', function (e) {
      if (xStart === null) return;
      var delta = e.changedTouches[0].clientX - xStart;
      if (Math.abs(delta) > 55) arata(indexCurent + (delta < 0 ? 1 : -1));
      xStart = null;
    }, { passive: true });

    window.__lightbox = { reindexeaza: reindexeaza };
  }

  /* --- Formular de rezervare --------------------------------------------- */
  function initFormular() {
    var formular = document.querySelector('.formular form');
    if (!formular) return;

    var raspuns = document.querySelector('.formular__raspuns');
    var buton = formular.querySelector('button[type="submit"]');
    var textInitialButon = buton ? buton.textContent : '';

    function arataRaspuns(tip, html) {
      if (!raspuns) return;
      raspuns.className = 'formular__raspuns este-vizibil formular__raspuns--' + tip;
      raspuns.innerHTML = html;
      raspuns.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function valideazaCamp(camp) {
      var grup = camp.closest('.camp');
      var eroare = grup ? grup.querySelector('.camp__eroare') : null;
      var valid = camp.checkValidity();

      if (camp.name === 'telefon' && camp.value.trim()) {
        var cifre = camp.value.replace(/\D/g, '');
        valid = cifre.length >= 9;
      }

      camp.setAttribute('aria-invalid', String(!valid));
      if (eroare) {
        eroare.textContent = valid ? '' : (camp.dataset.eroare || 'Vă rugăm completați acest câmp.');
      }
      return valid;
    }

    formular.querySelectorAll('input, textarea, select').forEach(function (camp) {
      camp.addEventListener('blur', function () { valideazaCamp(camp); });
      camp.addEventListener('input', function () {
        if (camp.getAttribute('aria-invalid') === 'true') valideazaCamp(camp);
      });
    });

    /* Data plecării nu poate fi înaintea sosirii */
    var sosire = formular.querySelector('[name="sosire"]');
    var plecare = formular.querySelector('[name="plecare"]');
    var azi = new Date().toISOString().split('T')[0];
    if (sosire) {
      sosire.min = azi;
      sosire.addEventListener('change', function () {
        if (plecare) {
          plecare.min = sosire.value || azi;
          if (plecare.value && plecare.value < sosire.value) plecare.value = '';
        }
      });
    }
    if (plecare) plecare.min = azi;

    formular.addEventListener('submit', function (e) {
      e.preventDefault();

      var campuri = formular.querySelectorAll('input[required], textarea[required], select[required]');
      var totValid = true;
      campuri.forEach(function (camp) {
        if (!valideazaCamp(camp)) totValid = false;
      });

      if (!totValid) {
        arataRaspuns('eroare', 'Vă rugăm verificați câmpurile marcate.');
        var primulGresit = formular.querySelector('[aria-invalid="true"]');
        if (primulGresit) primulGresit.focus();
        return;
      }

      var cheie = formular.querySelector('[name="access_key"]');
      var cheieLipsa = !cheie || !cheie.value || cheie.value.indexOf('INLOCUIESTE') !== -1;

      if (cheieLipsa) {
        arataRaspuns('eroare',
          'Formularul nu este încă activat. Vă rugăm sunați la ' +
          '<a href="tel:+40727329624">0727 329 624</a> — vă răspundem imediat.');
        return;
      }

      if (buton) { buton.disabled = true; buton.textContent = 'Se trimite…'; }

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(formular)))
      })
        .then(function (r) { return r.json(); })
        .then(function (date) {
          if (date.success) {
            arataRaspuns('succes',
              '<strong>Vă mulțumim!</strong> Cererea dumneavoastră a fost trimisă. ' +
              'Vă contactăm în cel mai scurt timp pentru confirmare.');
            formular.reset();
          } else {
            throw new Error(date.message || 'Eroare');
          }
        })
        .catch(function () {
          arataRaspuns('eroare',
            'Nu am putut trimite cererea. Vă rugăm sunați la ' +
            '<a href="tel:+40727329624">0727 329 624</a>.');
        })
        .then(function () {
          if (buton) { buton.disabled = false; buton.textContent = textInitialButon; }
        });
    });
  }

  /* --- Pornire ----------------------------------------------------------- */
  function porneste() {
    initMeniu();
    initAntet();
    initReveal();
    initFiltre();
    initLightbox();
    initFormular();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', porneste);
  } else {
    porneste();
  }
})();
