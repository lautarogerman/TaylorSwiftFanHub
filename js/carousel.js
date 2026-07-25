// Carrusel de tarjetas placeholder (una por álbum/era).

let carouselIndex = 0;
let carouselTimer = null;

function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");

  DISCOGRAPHY.forEach((album, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";

    const card = document.createElement("div");
    card.className = "era-card";
    card.style.background = `linear-gradient(135deg, ${album.gradient[0]}, ${album.gradient[1]})`;
    card.setAttribute("role", "img");
    card.setAttribute(
      "aria-label",
      `Imagen de marcador de posición para el álbum ${album.title} (${album.year})`
    );

    card.innerHTML = `
      <span class="era-label">Era</span>
      <span class="era-title">${album.title}</span>
      <span class="era-year">${album.year}</span>
    `;

    slide.appendChild(card);
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });

  document.getElementById("carouselPrev").addEventListener("click", () => {
    goToSlide(carouselIndex - 1);
  });
  document.getElementById("carouselNext").addEventListener("click", () => {
    goToSlide(carouselIndex + 1);
  });

  startCarouselAutoplay();
}

function goToSlide(index) {
  const total = DISCOGRAPHY.length;
  carouselIndex = (index + total) % total;
  const track = document.getElementById("carouselTrack");
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;

  document.querySelectorAll("#carouselDots .dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === carouselIndex);
  });
}

function startCarouselAutoplay() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    goToSlide(carouselIndex + 1);
  }, 5000);
}
