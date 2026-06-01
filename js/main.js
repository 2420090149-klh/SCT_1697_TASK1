document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ACTIVE LINK IDENTIFICATION
  // ==========================================
  const currentPath = window.location.pathname;
  const navLinksList = document.querySelectorAll('.nav-link');
  
  let activeFound = false;
  navLinksList.forEach(link => {
    // Clear active class first
    link.classList.remove('active');
    
    // Check if the link's href matches the current path
    const href = link.getAttribute('href');
    if (currentPath.endsWith(href) || (currentPath.endsWith('/') && href === 'index.html')) {
      link.classList.add('active');
      activeFound = true;
    }
  });

  // Fallback: If no exact active page, make Home active
  if (!activeFound && navLinksList.length > 0) {
    // If we're on a subpage or custom route that isn't mapped, default to Home
    if (currentPath === '' || currentPath === '/' || currentPath.includes('index')) {
      navLinksList[0].classList.add('active');
    }
  }

  // ==========================================
  // 2. SCROLL SHIFT DETECTOR (VIVID DESIGN)
  // ==========================================
  const headerNav = document.getElementById('headerNav');
  
  const handleScroll = () => {
    // Highly compatible cross-browser scroll detection
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
    
    if (scrollTop > 15) {
      headerNav.classList.add('scrolled');
    } else {
      headerNav.classList.remove('scrolled');
    }
  };

  // Run on load and scroll
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleScroll);
  handleScroll(); // Trigger immediately to check current state

  // ==========================================
  // 4. RESPONSIVE HAMBURGER MENU
  // ==========================================
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      // Prevent background scrolling when menu is active
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // 5. ENHANCED FORM INTERACTION (CONTACT PAGE)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate submission animation
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="spinner" width="18" height="18" viewBox="0 0 50 50" style="animation: rotateClockwise 1s linear infinite; margin-right: 8px;">
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="80, 200" stroke-dashoffset="0"></circle>
        </svg>
        Sending...
      `;

      setTimeout(() => {
        submitBtn.style.background = 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)';
        submitBtn.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.4)';
        submitBtn.innerHTML = 'Message Sent Successfully!';
        
        // Reset form
        contactForm.reset();
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1500);
    });
  }
});
