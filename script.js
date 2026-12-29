// MFONI — Curated Photography Portfolio

const photos = [
  {
    src: "images/163A0630.jpg",
    title: "Last light",
    category: "MOMENTS",
    ratio: "1800/1200",
    alt: "A person watching the sun set over the water"
  },
  {
    src: "images/IMG_3264.jpg",
    title: "Through the arches",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A curved timber walkway framing a tree-lined path"
  },
  {
    src: "images/DSC09766.jpg",
    title: "In the frame",
    category: "PEOPLE",
    ratio: "1200/1800",
    alt: "A candid portrait"
  },
  {
    src: "images/IMG_5953.jpg",
    title: "After the rain",
    category: "MOMENTS",
    ratio: "1800/1200",
    alt: "An illuminated Japanese street on a rainy evening"
  },
  {
    src: "images/DSC09219.jpg",
    title: "Small gestures",
    category: "MOMENTS",
    ratio: "1800/1200",
    alt: "An intimate wedding detail"
  },
  {
    src: "images/DSC08057.jpg",
    title: "Under glass",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A lush conservatory interior"
  },
  {
    src: "images/DSC09758.jpg",
    title: "Open air",
    category: "MOMENTS",
    ratio: "1800/1200",
    alt: "A paraglider above the ocean"
  },
  {
    src: "images/DSC07982.jpg",
    title: "In bloom",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A butterfly resting on orange blossoms"
  },
  {
    src: "images/DSC07727.jpg",
    title: "Encounter",
    category: "PEOPLE",
    ratio: "1200/1800",
    alt: "A portrait in natural light"
  },
  {
    src: "images/DSC08096.jpg",
    title: "Reflections",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A reflective walkway in evening light"
  },
  {
    src: "images/IMG_6285.jpg",
    title: "By the water",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A quiet canal in Japan"
  },
  {
    src: "images/DSC08092.jpg",
    title: "Details",
    category: "PLACES",
    ratio: "1800/1200",
    alt: "A colorful orchid in close-up"
  }
];

// GALLERY

const gallery = document.getElementById("gallery");

const cards = photos.map((photo, index) => `
  <figure
    class="photo-card"
    tabindex="0"
    role="button"
    aria-label="View ${photo.title}"
    data-index="${index}"
  >
    <img
      src="${photo.src}"
      alt="${photo.alt}"
      loading="${index < 2 ? "eager" : "lazy"}"
      width="${photo.ratio.split("/")[0]}" height="${photo.ratio.split("/")[1]}"
      decoding="async"
      ${index === 0 ? 'fetchpriority="high"' : ""}
      style="--ratio:${photo.ratio}"
    >

    <figcaption>
      <span>${photo.title}</span>
      <span>
        ${photo.category} /
        ${String(index + 1).padStart(2, "0")}
      </span>
    </figcaption>
  </figure>
`);

// Equal-height rows on larger screens; each photo retains its original ratio.
// On small screens CSS stacks the same cards in their original order.
const aspect = photo => {
  const [w, h] = photo.ratio.split("/").map(Number);
  return w / h;
};
const rows = [];
for (let i = 0; i < photos.length; i += 2) {
  const right = photos[i + 1];
  rows.push(`<div class="gallery-row" style="--left:${aspect(photos[i])}fr;--right:${right ? aspect(right) : 1}fr">${cards.slice(i, i + 2).join("")}</div>`);
}
gallery.innerHTML = rows.join("");


// FULLSCREEN PHOTO VIEWER

const dialog = document.getElementById("lightbox");
const viewer = dialog.querySelector("img");
const caption = dialog.querySelector(".lightbox-caption");

let active = 0;

function showPhoto(index) {
  active = (index + photos.length) % photos.length;

  viewer.src = photos[active].src;
  viewer.alt = photos[active].alt;

  caption.textContent =
    `${photos[active].title} — ` +
    `${String(active + 1).padStart(2, "0")} / ${photos.length}`;
}

function openPhoto(index) {
  showPhoto(index);
  dialog.showModal();
}


// OPEN PHOTO

gallery.addEventListener("click", event => {
  const card = event.target.closest(".photo-card");

  if (card) {
    openPhoto(Number(card.dataset.index));
  }
});


// KEYBOARD ACCESSIBILITY

gallery.addEventListener("keydown", event => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches(".photo-card")
  ) {
    event.preventDefault();
    openPhoto(Number(event.target.dataset.index));
  }
});


// LIGHTBOX CONTROLS

dialog.querySelector(".lightbox-close").onclick = () => {
  dialog.close();
};

dialog.querySelector(".lightbox-prev").onclick = () => {
  showPhoto(active - 1);
};

dialog.querySelector(".lightbox-next").onclick = () => {
  showPhoto(active + 1);
};

installPhotoSwipe(dialog, () => showPhoto(active - 1), () => showPhoto(active + 1));

// CLOSE WHEN CLICKING OUTSIDE IMAGE

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});


// ARROW KEY NAVIGATION

document.addEventListener("keydown", event => {
  if (!dialog.open) return;

  if (event.key === "ArrowLeft") {
    showPhoto(active - 1);
  }

  if (event.key === "ArrowRight") {
    showPhoto(active + 1);
  }
});


// MOBILE NAVIGATION

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menu.onclick = () => {
  const open = nav.classList.toggle("open");

  menu.setAttribute("aria-expanded", String(open));
};

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  });
});


// FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CONTACT FORM — Formspree, with native HTML POST as the no-JavaScript fallback.
const form = document.getElementById("contact-form");
const submitButton = form.querySelector('button[type="submit"]');
const formStatus = form.querySelector(".form-status");

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitButton.disabled || !form.reportValidity()) return;

  const payload = new FormData(form);
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  form.setAttribute("aria-busy", "true");
  formStatus.dataset.state = "pending";
  formStatus.textContent = "Sending your inquiry…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: payload,
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!response.ok) throw new Error("Submission not accepted");
    form.reset();
    formStatus.dataset.state = "success";
    formStatus.textContent = "Thanks for reaching out! Your inquiry was sent.";
  } catch {
    formStatus.dataset.state = "error";
    formStatus.textContent = "We couldn't confirm your inquiry was sent. Please try again or message me on Instagram.";
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.textContent = "Send inquiry";
    form.removeAttribute("aria-busy");
  }
});

// IMAGE ERROR CHECKING

document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("error", () => {
    console.error("MFONI: Image failed to load:", img.src);
  });
});
