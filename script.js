// script.js

document.addEventListener('DOMContentLoaded', function() {
  // ---------- IMAGE SLIDERS for each service card ----------
  const sliders = document.querySelectorAll('.slider-container');

  sliders.forEach((slider) => {
    const imagesContainer = slider.querySelector('.slider-images');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    const totalImages = imagesContainer.children.length;
    let currentIndex = 0;

    // safety: hide buttons if only one image (though we have 3 each)
    if (totalImages <= 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      return;
    }

    // function to update slide position
    const updateSlide = (index) => {
      // loop around
      if (index < 0) index = totalImages - 1;
      if (index >= totalImages) index = 0;
      currentIndex = index;
      imagesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    // event listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateSlide(currentIndex + 1);
      });
    }

    // optional: auto slide every 5 seconds (but not too intrusive)
    let autoSlide = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 5800);

    // pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    slider.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        updateSlide(currentIndex + 1);
      }, 5800);
    });

    // initialize first position
    updateSlide(0);
  });

  // ---------- WORKING WHATSAPP CONTACT FORM ----------
  const whatsappForm = document.getElementById('whatsappForm');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill all fields.');
        return;
      }

      // prepare whatsapp message (St Helena country code 290 already)
      const phone = '29061078';  // without '+' for safe URL
      const fullMessage = `Hello Corkers!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Message:* ${encodeURIComponent(message)}%0A%0A(from website contact form)`;

      const waUrl = `https://wa.me/${phone}?text=${fullMessage}`;

      // open WhatsApp in new tab
      window.open(waUrl, '_blank');
    });
  }

  // ---------- SMOOTH SCROLL FOR NAVIGATION (additional) ----------
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href'); // e.g. #services
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // optional: add entrance animation on scroll for elements (already have CSS pop)
  // we also add a simple class to header background on scroll
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.fixed-header');
    if (window.scrollY > 50) {
      header.style.background = 'rgba(255,255,255,0.98)';
      header.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
    } else {
      header.style.background = 'rgba(255,255,255,0.92)';
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
    }
  });

  // fix for mobile nav closing after click (optional)
  // ... not needed for usability

  console.log('Corkers website ready');
});