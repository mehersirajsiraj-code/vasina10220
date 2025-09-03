// Contact Form Handler
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let response = document.getElementById("formResponse");

  if (name && email && message) {
    response.innerHTML = `? Thank you <b>${name}</b>! Your message has been sent.`;
    response.style.color = "lightgreen";
    this.reset();
  } else {
    response.innerHTML = "?? Please fill in all fields.";
    response.style.color = "red";
  }
});

// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Stars Generator
const starsContainer = document.querySelector('.stars');

function createStar() {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.left = Math.random() * window.innerWidth + 'px';
  star.style.top = "-10px";
  star.style.animationDuration = (Math.random() * 5 + 5) + 's';
  starsContainer.appendChild(star);

  setTimeout(() => star.remove(), 10000);
}

setInterval(createStar, 200);