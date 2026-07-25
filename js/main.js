// ATLAS EXPEDITIONS — Main JavaScript Functionality

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Expedition difficulty filters */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.exp-card');
  const emptyState = document.getElementById('emptyState');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.difficulty === filter;
        card.style.display = match ? 'flex' : 'none';
        if (match) visibleCount++;
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  });

  /* Inquiry form — handling & validation */
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!inquiryForm.checkValidity()) {
        inquiryForm.reportValidity();
        return;
      }
      const submitBtn = inquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Inquiry Sent ✓';
      submitBtn.disabled = true;
      submitBtn.style.backgroundColor = '#4f8a5b';
      
      setTimeout(() => {
        inquiryForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.backgroundColor = '';
      }, 2500);
    });
  }

  /* View Itinerary Modal / Alert handling */
  document.querySelectorAll('.exp-card .btn-dark').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cardTitle = btn.closest('.exp-card-body')?.querySelector('.exp-title')?.textContent || 'Expedition';
      // If href is book.html, preselect in dropdown if on book.html page
      const expeditionSelect = document.getElementById('expedition');
      if (expeditionSelect) {
        const titleLower = cardTitle.toLowerCase();
        for (let option of expeditionSelect.options) {
          if (option.text.toLowerCase().includes(titleLower) || titleLower.includes(option.text.toLowerCase())) {
            expeditionSelect.value = option.value;
            break;
          }
        }
      }
    });
  });

});
