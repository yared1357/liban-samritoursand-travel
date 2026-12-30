const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
    document.querySelectorAll(".nav a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("inquiryForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = data.get("name").trim();
  const service = data.get("service");
  const destination = data.get("destination").trim();
  feedback.textContent = `Thank you, ${name}. Your ${service.toLowerCase()} enquiry${destination ? ` for ${destination}` : ""} is ready for the team. This demo does not send or store information yet.`;
  form.reset();
});


// Ethiopia destinations carousel: autoplay, arrows, dots and touch swipe.
(() => {
  const track = document.getElementById("ethiopiaTrack");
  const dotsWrap = document.getElementById("ethiopiaDots");
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.querySelectorAll(".ethiopia-slide"));
  const prev = document.getElementById("ethiopiaPrev");
  const next = document.getElementById("ethiopiaNext");
  let current = 0;
  let timer;
  let touchStartX = 0;

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (index === 0 ? " active" : "");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show destination ${index + 1}`);
    dot.addEventListener("click", () => goTo(index, true));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function render() {
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === current);
      dot.setAttribute("aria-current", index === current ? "true" : "false");
    });
  }

  function goTo(index, resetTimer = false) {
    current = (index + slides.length) % slides.length;
    render();
    if (resetTimer) restart();
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => goTo(current + 1), 6000);
  }

  prev.addEventListener("click", () => goTo(current - 1, true));
  next.addEventListener("click", () => goTo(current + 1, true));

  track.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  track.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) goTo(current + (delta < 0 ? 1 : -1), true);
  }, { passive: true });

  track.addEventListener("mouseenter", () => window.clearInterval(timer));
  track.addEventListener("mouseleave", restart);
  track.addEventListener("focusin", () => window.clearInterval(timer));
  track.addEventListener("focusout", restart);

  document.querySelectorAll(".slide-link").forEach(link => {
    link.addEventListener("click", () => {
      const destinationField = document.querySelector('input[name="destination"]');
      if (destinationField) destinationField.value = link.dataset.destination || "";
    });
  });

  render();
  restart();
})();


// Main hero destination slider.
(() => {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const placeButtons = Array.from(document.querySelectorAll(".hero-place"));
  const prev = document.getElementById("heroPrev");
  const next = document.getElementById("heroNext");
  const kicker = document.getElementById("heroKicker");
  const title = document.getElementById("heroTitle");
  const description = document.getElementById("heroDescription");
  if (!slides.length || !prev || !next) return;

  const copy = [
    ["DISCOVER ETHIOPIA · LALIBELA", "A journey through\n<em>living history.</em>", "Discover the extraordinary rock-hewn churches and timeless heritage of Lalibela."],
    ["DISCOVER ETHIOPIA · SIMIEN MOUNTAINS", "Find your wild.\n<em>Find your wonder.</em>", "Explore Ethiopia's dramatic highlands, mountain scenery and unforgettable trails."],
    ["DISCOVER ETHIOPIA · HARAR", "Stories around\n<em>every corner.</em>", "Experience the colourful streets, culture and heritage of the historic city of Harar."],
    ["EXPLORE THE WORLD · PARIS", "Fall in love\n<em>with somewhere new.</em>", "From iconic city escapes to special occasions, let us help plan your next trip."],
    ["EXPLORE THE WORLD · DUBAI", "Make room for\n<em>something amazing.</em>", "Discover a world of modern skylines, unforgettable stays and new experiences."],
    ["EXPLORE THE WORLD · ZANZIBAR", "Take the scenic\n<em>route to paradise.</em>", "Dream of turquoise waters and island time? Let's start planning your getaway."]
  ];
  let current = 0;
  let timer;
  let touchX = 0;

  function show(index, reset = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    placeButtons.forEach((button, i) => {
      button.classList.toggle("active", i === current);
      button.setAttribute("aria-pressed", i === current ? "true" : "false");
    });
    kicker.textContent = copy[current][0];
    title.innerHTML = copy[current][1].replace("\n", "<br>");
    description.textContent = copy[current][2];
    if (reset) restart();
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(current + 1, false), 5600);
  }

  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  placeButtons.forEach(button => button.addEventListener("click", () => show(Number(button.dataset.slide))));
  const hero = document.querySelector(".hero-slider");
  hero.addEventListener("mouseenter", () => window.clearInterval(timer));
  hero.addEventListener("mouseleave", restart);
  hero.addEventListener("touchstart", event => { touchX = event.changedTouches[0].screenX; }, { passive: true });
  hero.addEventListener("touchend", event => {
    const distance = event.changedTouches[0].screenX - touchX;
    if (Math.abs(distance) > 55) show(current + (distance < 0 ? 1 : -1));
  }, { passive: true });
  show(0, false);
  restart();
})();
