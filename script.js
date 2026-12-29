document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const themeButton = document.querySelector('.theme-btn');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      themeButton.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
    themeButton.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('[data-category]');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    projects.forEach(project => {
      project.hidden = selected !== 'all' && project.dataset.category !== selected;
    });
  }));

  const form = document.querySelector('#contact-form');
  if (form) {
    const fields = ['name', 'email', 'message'];
    const showError = (field, message) => {
      const error = form.querySelector(`[data-error="${field}"]`);
      if (error) error.textContent = message;
    };
    form.addEventListener('submit', event => {
      event.preventDefault();
      let valid = true;
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      fields.forEach(field => showError(field, ''));
      if (name.length < 2) { showError('name', 'Please enter at least 2 characters.'); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showError('email', 'Enter a valid email address.'); valid = false; }
      if (message.length < 10) { showError('message', 'Message must be at least 10 characters.'); valid = false; }
      if (valid) {
        form.reset();
        const success = document.querySelector('.success');
        success.textContent = 'Thanks! Your form passed validation. This demo does not send messages to a server.';
        success.style.display = 'block';
      }
    });
    fields.forEach(field => form.elements[field].addEventListener('input', () => showError(field, '')));
  }
});
