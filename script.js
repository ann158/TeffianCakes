/* ================= HERO SLIDER ================= */
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function showSlide(index){
  slides.forEach(s => s.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide(){
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide(){
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);
setInterval(nextSlide, 6000);

/* ================= TESTIMONIAL SLIDER ================= */
let testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function showTestimonial(i){
  testimonials.forEach(t => t.classList.remove('active'));
  testimonials[i].classList.add('active');
}

setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}, 5000);

/* ================= MOBILE MENU ================= */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

/* ================= ACTIVE NAV LINK ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (pageYOffset >= top) current = section.getAttribute("id");
  });

  navLinks.forEach(a => {
    a.classList.remove("active");
    if(a.getAttribute("href") === `#${current}`) a.classList.add("active");
  });
});

/* ================= BACK TO TOP BUTTON ================= */
const topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.className = "top-btn";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================= GALLERY CAROUSEL ================= */
const gTrack = document.querySelector('.g-track');
const gImages = document.querySelectorAll('.g-track img');
const gPrev = document.querySelector('.g-prev');
const gNext = document.querySelector('.g-next');
let gIndex = 0;
const gVisible = 3;
const gWidth = gImages[0].clientWidth + 15;

function updateGallery() {
  gTrack.style.transform = `translateX(-${gIndex * gWidth}px)`;
}

gNext.addEventListener('click', () => {
  if (gIndex < gImages.length - gVisible) gIndex++;
  else gIndex = 0;
  updateGallery();
});

gPrev.addEventListener('click', () => {
  if (gIndex > 0) gIndex--;
  else gIndex = gImages.length - gVisible;
  updateGallery();
});

setInterval(() => {
  if (gIndex < gImages.length - gVisible) gIndex++;
  else gIndex = 0;
  updateGallery();
}, 4000);

/* ================= ORDER FORM ================= */
const orderForm = document.getElementById('orderForm');
orderForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const product = document.getElementById('product').value;
  const date = document.getElementById('date').value;
  const details = document.getElementById('details').value;

  const waMessage = `Hello! I would like to place an order.\nName: ${name}\nPhone: ${phone}\nProduct: ${product}\nDate: ${date}\nDetails: ${details}`;
  const waLink = `https://wa.me/254729244933?text=${encodeURIComponent(waMessage)}`;
  window.open(waLink, '_blank');
});
