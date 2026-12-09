// Preview visits and QA never send production analytics events.
const isProduction = ['stillersealcoating.com', 'www.stillersealcoating.com'].includes(location.hostname);
if (isProduction) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-6KLZYMCQMT');
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-6KLZYMCQMT';
  document.head.append(tag);
  // Only a valid form submission creates this token; a direct thank-you visit is not a lead.
  if (location.pathname.replace(/\.html$/, '').replace(/\/$/, '') === '/thank-you' && sessionStorage.getItem('estimate-pending')) {
    sessionStorage.removeItem('estimate-pending');
    gtag('event', 'generate_lead', { form_name: 'estimate', method: 'website' });
  }
  document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"],a[href^="sms:"]').forEach(link => {
    link.addEventListener('click', () => gtag('event', 'contact_click', { contact_method: link.protocol.replace(':', '') }));
  });
}
const form = document.querySelector('form[name="estimate"]');
if (form) {
  const phone = form.querySelector('#phone');
  const email = form.querySelector('#email');
  const photos = form.querySelector('#photos');
  function updateContact() {
    const emailPreferred = form.querySelector('[name="contact-method"]:checked').value === 'email';
    phone.required = !emailPreferred;
    email.required = emailPreferred;
    form.querySelector('[for="email"]').textContent = emailPreferred ? 'Email' : 'Email (optional)';
    form.querySelector('[for="phone"]').textContent = emailPreferred ? 'Phone Number (optional)' : 'Phone Number';
  }
  form.querySelectorAll('[name="contact-method"]').forEach(input => input.addEventListener('change', updateContact));
  updateContact();
  photos.addEventListener('change', () => {
    const file = photos.files[0];
    photos.setCustomValidity(file && (file.size > 8 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) ? 'Choose one JPG, PNG or WebP image up to 8 MB.' : '');
    photos.reportValidity();
  });
  form.addEventListener('submit', () => { if (isProduction) sessionStorage.setItem('estimate-pending', '1'); });
}
