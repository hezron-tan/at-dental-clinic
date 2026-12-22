(function () {
  'use strict';

  /** Works on site root and GitHub Pages project URLs (e.g. /at-dental-clinic/). */
  var CLINIC_DATA_URL = new URL('data/clinic.json', window.location.href).href;

  /** Sets the footer copyright year to the current calendar year. */
  function setCopyrightYear() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * @param {string} id
   * @param {string | undefined} value
   */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }

  /** @param {Record<string, unknown>} data */
  function applyClinicInfo(data) {
    setText('clinic-name', data.name);
    setText('clinic-tagline', data.tagline);
    setText('clinic-address', data.address);
    setText('clinic-phone', data.phone);
    setText('clinic-email', data.email);
    setText('clinic-hours', data.hours);
    if (typeof data.name === 'string' && data.name) {
      document.title = data.name;
    }

    const emailLink = document.getElementById('clinic-email-link');
    if (emailLink && data.email) {
      emailLink.href = 'mailto:' + data.email;
      emailLink.textContent = String(data.email);
    }

    const footerName = document.getElementById('clinic-name-footer');
    if (footerName && data.name) footerName.textContent = String(data.name);

    const social = data.social;
    if (social && typeof social === 'object') {
      const fb = document.querySelector('[data-testid="social-facebook"]');
      if (fb && social.facebook) fb.setAttribute('href', String(social.facebook));
      const ig = document.querySelector('[data-testid="social-instagram"]');
      if (ig && social.instagram) ig.setAttribute('href', String(social.instagram));
    }
  }

  async function loadClinicInfo() {
    try {
      const res = await fetch(CLINIC_DATA_URL, { cache: 'no-cache' });
      if (!res.ok) {
        throw new Error('HTTP ' + res.status);
      }
      const data = await res.json();
      applyClinicInfo(data);
    } catch (err) {
      console.warn('Could not load clinic info from', CLINIC_DATA_URL, err);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setCopyrightYear();
    loadClinicInfo();
  });
})();