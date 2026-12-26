'use strict';

// Navigation is shared by all seven pages.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('header')) showMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:760px)').addEventListener('change', () => showMenu(false));

// Keep the content visible even when animations or browser APIs are unavailable.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduced.matches) {
  const enter = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target;
        item.classList.add('appear');
        item.addEventListener('animationend', () => item.classList.remove('appear'), { once: true });
        enter.unobserve(item);
      }
    },
    { threshold: 0.06 },
  );
  document.querySelectorAll('.reveal').forEach((item) => enter.observe(item));
}

const scene = document.querySelector('.scene');
if (scene) {
  const area = scene.parentElement;
  function setMotion() {
    document.body.classList.toggle('paused', reduced.matches);
  }
  reduced.addEventListener('change', setMotion);
  setMotion();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      scene.classList.toggle('offscreen', !entry.isIntersecting);
    }).observe(scene);
  }
  // Move the layers in perspective. No continuous JavaScript rendering loop.
  let frame = 0;
  function move(x, y) {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      scene.style.setProperty('--x', x.toFixed(3));
      scene.style.setProperty('--y', y.toFixed(3));
    });
  }
  area.addEventListener('pointermove', (event) => {
    if (reduced.matches || event.pointerType === 'touch') return;
    const box = area.getBoundingClientRect();
    move((2 * (event.clientX - box.left)) / box.width - 1, (2 * (event.clientY - box.top)) / box.height - 1);
  });
  area.addEventListener('pointerleave', () => move(0, 0));
}

// A service-specific link can preselect only one of the three known options.
const service = document.querySelector('#service');
if (service) {
  const requested = new URLSearchParams(location.search).get('service');
  if ([...service.options].some((option) => option.value === requested)) service.value = requested;
}

// WhatsApp handles delivery. No form data goes to an SSTG server.
document.querySelectorAll('form[data-kind]').forEach((form) => {
  const status = form.querySelector('.status');
  const fields = [...form.querySelectorAll('[data-label]')];
  const application = form.dataset.kind === 'application';
  function validate(field) {
    let message = '';
    if (field.required && !field.value.trim()) message = 'Please complete this field.';
    else if (
      field.type === 'tel' &&
      (/[^0-9+(). -]/.test(field.value) || !/^\d{7,15}$/.test(field.value.replace(/\D/g, '')))
    )
      message = 'Enter a phone number with 7 to 15 digits.';
    else if (field.type === 'url' && field.value && !/^https?:\/\//i.test(field.value.trim()))
      message = 'Use a link starting with https:// or http://.';
    field.setCustomValidity(message);
  }
  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    status.replaceChildren();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    fields.forEach(validate);
    if (!form.reportValidity()) return;
    const message = [
      application
        ? 'Hello SSTG TECH, I would like to join the team.'
        : 'Hello SSTG TECH, I would like to request a quote.',
      '',
    ];
    for (const field of fields) {
      const value = field.tagName === 'SELECT' ? field.selectedOptions[0].text : field.value.trim();
      if (value) message.push(field.dataset.label + ': ' + value);
    }
    const fallback = document.createElement('a');
    fallback.href = 'https://wa.me/918220732684?text=' + encodeURIComponent(message.join('\n'));
    fallback.textContent = 'Open the draft again';
    fallback.target = '_blank';
    fallback.rel = 'noopener noreferrer';
    status.replaceChildren('Send your draft in WhatsApp to finish. ', fallback);
    fallback.click();
  });
  form.querySelector('[type="submit"]').disabled = false;
});
