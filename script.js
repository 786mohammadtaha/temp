const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('#navLinks a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelectorAll('[data-package]').forEach((button) => {
  button.addEventListener('click', () => {
    const packageName = button.dataset.package;
    const serviceSelect = document.getElementById('serviceSelect');
    serviceSelect.value = 'Academic Project Development';
    const message = document.querySelector('textarea[name="message"]');
    message.value = `I am interested in the ${packageName} academic project package. Please share more details.`;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const service = formData.get('service');
  const message = formData.get('message').trim();

  // Replace this address with your company's real email address.
  const companyEmail = 'hello@yourcompany.com';
  const subject = encodeURIComponent(`New project enquiry: ${service}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`
  );

  document.getElementById('formNote').textContent =
    'Your email app should open with the enquiry details. Please send the email to complete your enquiry.';
  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
});
