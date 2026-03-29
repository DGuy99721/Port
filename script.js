console.log("Portfolio loaded 🚀");

const bars = document.querySelectorAll('.progress-bar');
let triggered = false;

window.addEventListener('scroll', () => {
  const skillsSection = document.getElementById('skills');
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (sectionTop < screenHeight && !triggered) {
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width');
    });
    triggered = true;
  }
});


const cursor = document.querySelector('.cursor');
const trail = document.querySelector('.cursor-trail');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  trail.style.left = e.clientX + 'px';
  trail.style.top = e.clientY + 'px';
});

const links = document.querySelectorAll('a');

links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    cursor.style.transform = "scale(2)";
    trail.style.transform = "scale(1.5)";
  });

  link.addEventListener('mouseleave', () => {
    cursor.style.transform = "scale(1)";
    trail.style.transform = "scale(1)";
  });
});

const starsContainer = document.querySelector(".stars");

  for (let i = 0; i < 120; i++) {
    let star = document.createElement("div");
    star.classList.add("star");

    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";

    let size = Math.random() * 10;
    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDuration = (Math.random() * 3 + 2) + "s";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
  }


  function openEmail(e) {
  e.preventDefault();

  window.location.href = "mailto:ashujpchi@gmail.com";

  setTimeout(() => {
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=ashujpchi@gmail.com",
      "_blank"
    );
  }, 800);
}
