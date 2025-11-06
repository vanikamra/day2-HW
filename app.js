// Buttons
document.querySelectorAll('.action-button[data-alert]').forEach(btn => {
  btn.addEventListener('click', () => {
    alert(btn.getAttribute('data-alert'));
  });
});
// Finds every button with data-alert.
// Shows a popup alert when clicked.
document.querySelectorAll('.action-button[data-alert]').forEach(btn => {
  btn.addEventListener('click', () => {
    alert(btn.getAttribute('data-alert'));
  });
});


//Logs to the console when the add to cart button is clicked.
document.getElementById('addToCartBtn')?.addEventListener('click', () => {
  console.log('Item added to cart!');
});

document.getElementById('confirmBtn')?.addEventListener('click', () => {
  if (confirm('Are you sure?')) {
    console.log('Action confirmed!');
  } else {
    console.log('Action cancelled!');
  }
});

// Modal 
//Gets elements by their ID or class. These are the parts that open/close the modal.
const modal = document.getElementById('myModal');
const openModalBtn = document.getElementById('openModal');
const closeBtn = document.querySelector('.modal .close');
const cancelBtn = document.querySelector('[data-close-modal]');
const okBtn = document.getElementById('modalOk');


//Simple functions to toggle visibility. Buttons call these when clicked.
function openModal() {
  modal.setAttribute('aria-hidden', 'false');
  // focus trap starter: move focus to first meaningful control
  okBtn?.focus();
}
function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  openModalBtn?.focus();
}

openModalBtn?.addEventListener('click', openModal);
closeBtn?.addEventListener('click', closeModal);
cancelBtn?.addEventListener('click', closeModal);
okBtn?.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    closeModal();
  }
});

// Carousel //Keeps track of which slide is showing (slideIndex). Hides all slides and only displays the current one. Highlights the matching dot underneath
let slideIndex = 1;
const slides = Array.from(document.getElementsByClassName('carousel-slide'));
const dots = Array.from(document.getElementsByClassName('dot'));

function showSlides(n) {
  if (!slides.length) return;
  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  slides.forEach(s => (s.style.display = 'none'));
  dots.forEach(d => d.classList.remove('active'));

  slides[slideIndex - 1].style.display = 'block';
  dots[slideIndex - 1].classList.add('active');
  dots.forEach((d, i) => d.setAttribute('aria-selected', i === slideIndex - 1 ? 'true' : 'false'));
}
//Move forward/backward or jump to a specific image. Clicking the arrows or dots triggers these.
function plusSlides(n) { showSlides((slideIndex += n)); }
function currentSlide(n) { showSlides((slideIndex = n)); }

// Init
showSlides(slideIndex);

// Controls
document.querySelector('.prev')?.addEventListener('click', () => plusSlides(-1));
document.querySelector('.next')?.addEventListener('click', () => plusSlides(1));
dots.forEach(d => d.addEventListener('click', () => currentSlide(Number(d.dataset.slide))));
