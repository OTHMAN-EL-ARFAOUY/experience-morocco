// Mobile sticky CTA and Quick-design modal behavior
document.addEventListener('DOMContentLoaded', function(){
  // Modal elements
  const modal = document.getElementById('quickDesignModal');
  const stickyBtn = document.getElementById('stickyDesignBtn');
  const designLinks = document.querySelectorAll('a[href="#design"]');
  const closeBtn = modal ? modal.querySelector('.modal-close') : null;
  const form = document.getElementById('quickDesignForm');

  function openModal(){ if(modal){ modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; modal.querySelector('input')?.focus(); }}
  function closeModal(){ if(modal){ modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }}

  if(stickyBtn) stickyBtn.addEventListener('click', openModal);
  designLinks.forEach(l=> l.addEventListener('click', function(e){ e.preventDefault(); openModal(); }));
  if(closeBtn) closeBtn.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });

  // quick form submission: open mail client with pre-filled subject/body (no backend required)
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name') || '';
      const email = data.get('email') || '';
      const dates = data.get('dates') || '';
      const message = data.get('message') || '';
      
      // Show success message
      const statusEl = document.getElementById('formStatus');
      if(statusEl){
        statusEl.style.display='block';
        statusEl.textContent='✓ Thank you! We\'ll be in touch within 24 hours.';
      }
      
      // Disable form inputs temporarily
      Array.from(form.elements).forEach(el => el.disabled=true);
      
      // Close modal after 2 seconds
      setTimeout(() => {
        closeModal();
        form.reset();
        Array.from(form.elements).forEach(el => el.disabled=false);
        if(statusEl) statusEl.style.display='none';
      }, 2000);
      
      // Also trigger mailto as backup
      const subject = encodeURIComponent('Design request: Custom Morocco itinerary');
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nDates: ${dates}\n\nMessage:\n${message}`);
      window.location.href = `mailto:hello@experiencemorocco.com?subject=${subject}&body=${body}`;
    });
  }

  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        const target = document.querySelector(href);
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
      }
    });
  });
});