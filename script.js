// script.js — basic UI interactions
document.addEventListener('DOMContentLoaded', function(){
  // init Swiper
  const swiper = new Swiper('.mySwiper', {
    loop: true,
    autoplay: { delay: 3500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    effect: 'slide'
  });

  // Search filter
  const searchInput = document.getElementById('searchInput');
  const cards = Array.from(document.querySelectorAll('.card'));
  searchInput.addEventListener('input', function(e){
    const q = e.target.value.trim().toLowerCase();
    cards.forEach(card => {
      const text = card.getAttribute('data-title').toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });

  // Category quick-filter (basic)
  const cats = Array.from(document.querySelectorAll('.cat'));
  cats.forEach(c => c.addEventListener('click', function(){
    const name = c.textContent.trim().toLowerCase();
    if(name === 'all'){
      cards.forEach(card => card.style.display = '');
      return;
    }
    cards.forEach(card => {
      const text = card.getAttribute('data-title').toLowerCase();
      card.style.display = text.includes(name) ? '' : 'none';
    });
  }));
});
