// Main JS for the portfolio site
// Features: smooth scrolling, active nav highlighting, contact form validation, EmailJS integration, and entry animations

// Smooth scroll + set active link on click
const navLinks = document.querySelectorAll('.nav-link');
if (navLinks.length) {
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    link.addEventListener('click', function(e) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        // scroll smoothly
        target.scrollIntoView({ behavior: 'smooth' });
        // set active
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // Highlight active nav link on scroll
  const sectionIds = Array.from(navLinks)
    .map(l => l.getAttribute('href'))
    .filter(h => h && h.startsWith('#'));

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    for (let id of sectionIds) {
      const section = document.querySelector(id);
      if (!section) continue;
      if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector('.nav-link[href="' + id + '"]');
        if (active) active.classList.add('active');
        break;
      }
    }
  });
}

// Contact form validation + EmailJS integration
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Initialize EmailJS (Replace with your actual Public Key)
(function() {
  emailjs.init("nG1sTLYvKt0DvNdSp"); // Example: emailjs.init("P12abcDEFxyz");
})();

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');
    const subject = contactForm.querySelector('#subject'); // optional subject input
    const fields = [name, email, message].filter(Boolean);

    // Validate input fields
    fields.forEach(field => {
      field.style.borderColor = '';
      field.removeAttribute('aria-invalid');
      if (!field.value || !field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        field.setAttribute('aria-invalid', 'true');
        valid = false;
      } else if (field.type === 'email') {
        const re = /^\S+@\S+\.\S+$/;
        if (!re.test(field.value)) {
          field.style.borderColor = '#e74c3c';
          field.setAttribute('aria-invalid', 'true');
          valid = false;
        }
      }
    });

    // If valid, send email via EmailJS
    if (valid) {
      const templateParams = {
        name: name.value,
        email: email.value,
        subject: subject ? subject.value : "New message from portfolio site",
        message: message.value
      };

      // Replace with your actual service ID and template ID
      emailjs.send("service_622ut9h", "template_t769zo2", templateParams)
        .then(() => {
          if (formSuccess) formSuccess.style.display = 'flex';
          setTimeout(() => {
            if (formSuccess) formSuccess.style.display = 'none';
            contactForm.reset();
            fields.forEach(f => f.style.borderColor = '');
          }, 1500);
        })
        .catch((error) => {
          console.error('EmailJS error:', error);
          alert("Failed to send message. Please try again later.");
        });
    }
  });
}

// Small entry animations for contact section
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.contact-section').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(24px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = 1;
      el.style.transform = 'none';
    }, 150);
  });
});
