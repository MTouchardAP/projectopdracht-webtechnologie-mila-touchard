// KAART MAKEN

const map = L.map("map").setView([51.1435, 4.3385], 14);

// OpenStreetMap-kaart toevoegen
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// Logo gebruiken als marker-icoon
const logoIcon = L.icon({
  iconUrl: "assets/logo.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Twee fictieve locaties toevoegen
L.marker([51.1435, 4.3385], { icon: logoIcon }).addTo(map);
L.marker([51.147, 4.345], { icon: logoIcon }).addTo(map);

// BEVESTIGING NA VERZENDEN

const contactForm = document.querySelector(".contact-form");
const confirmationMessage = document.querySelector(".confirmation-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  contactForm.classList.add("is-hidden");
  confirmationMessage.classList.remove("is-hidden");
});
