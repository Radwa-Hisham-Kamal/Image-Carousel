$(document).ready(function(){
  const carousel = $('.gallery-carousel');
  carousel.owlCarousel({
    loop:true,
    margin:22,
    nav:true,
    navText:['&#10094;','&#10095;'],
    smartSpeed:800,
    responsive:{
      0:{ items:1 },
      576:{ items:2 },
      768:{ items:3 },
      992:{ items:3 },
      1200:{ items:4 }
    }
  });

  const navButtons = document.querySelectorAll('.owl-nav button');
  navButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'translateY(-50%) scale(1.3)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translateY(-50%) scale(1)';
    });
  });
});