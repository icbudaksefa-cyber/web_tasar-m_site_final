const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

if (bookingForm && bookingMessage) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = bookingForm.querySelector("#name").value.trim();
    const guests = bookingForm.querySelector("#guests").value;
    const checkin = bookingForm.querySelector("#checkin").value;
    const checkout = bookingForm.querySelector("#checkout").value;

    if (!name || !checkin || !checkout) {
      bookingMessage.textContent = "Lütfen tüm alanları doldurun.";
      bookingMessage.style.color = "#d32f2f";
      return;
    }

    bookingMessage.textContent = `Teşekkürler, ${name}! Rezervasyon isteğiniz alındı. ${checkin} - ${checkout} arası ${guests} kişi için.`;
    bookingMessage.style.color = "#0b3d91";
    bookingForm.reset();
  });
}
