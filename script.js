document.addEventListener('DOMContentLoaded', () => {
  const skillProgressBars = document.querySelectorAll('.skill-progress');
  
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
  };
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const targetWidth = progressBar.getAttribute('data-progress') + '%';
        
        setTimeout(() => {
          progressBar.style.width = targetWidth;
        }, 100);
        
        skillObserver.unobserve(progressBar);
      }
    });
  }, observerOptions);
  
  skillProgressBars.forEach(bar => {
    skillObserver.observe(bar);
  });
  
  const sections = document.querySelectorAll('section:not(.hero)');
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
  });
  
  let lastScrollTop = 0;
  const parallaxElements = document.querySelector('.hero-bg');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (parallaxElements && scrollTop < window.innerHeight) {
      parallaxElements.style.transform = `translateY(${scrollTop * 0.5}px)`;
    }
    
    lastScrollTop = scrollTop;
  });
  
  const badges = document.querySelectorAll('.language-badge');
  
  badges.forEach(badge => {
    badge.addEventListener('mousemove', (e) => {
      const rect = badge.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      const inner = badge.querySelector('.badge-inner');
      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    badge.addEventListener('mouseleave', () => {
      const inner = badge.querySelector('.badge-inner');
      inner.style.transform = 'rotateX(0) rotateY(0)';
    });
  });
  
  const contactCards = document.querySelectorAll('.contact-card');
  
  contactCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  const timelineDot = document.querySelector('.timeline-dot');
  if (timelineDot) {
    const dotObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'pulse 2s infinite';
        }
      });
    }, { threshold: 0.5 });
    
    dotObserver.observe(timelineDot);
  }
});
