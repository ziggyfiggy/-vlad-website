document.addEventListener('DOMContentLoaded', function () 
  const programList = document.querySelector('.program-list');
  const cards = document.querySelectorAll('.program-card');
  const leftButton = document.querySelector('.carousel-button.left');
  const rightButton = document.querySelector('.carousel-button.right');
  
  let currentIndex = 0;
  const cardWidth = cards[0].offsetWidth + 20; // Width of card + margin
  function updateCarousel() {
    programList.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }
  leftButton.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });
  rightButton.addEventListener('click', () => {
    if (currentIndex < cards.length - 1) {
      currentIndex++;
      updateCarousel();
    }
  });
  // Optional: Drag functionality
  let isDragging = false;
  let startX, scrollLeft;
  programList.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - programList.offsetLeft;
    scrollLeft = programList.scrollLeft;
  });
  programList.addEventListener('mouseleave', () => {
    isDragging = false;
  });
  programList.addEventListener('mouseup', () => {
    isDragging = false;
  });
  programList.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - programList.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    programList.scrollLeft = scrollLeft - walk;
  });