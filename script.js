document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  const travelDateInput = document.getElementById("travelDate");
  const tripTypeSelect = document.getElementById("tripType");
  const serviceLinks = document.querySelectorAll(".service-link[data-service]");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Prevent selecting past travel dates
  if (travelDateInput) {
    const today = new Date().toISOString().split("T")[0];
    travelDateInput.setAttribute("min", today);
  }

  // Header scroll state
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Pre-select service when clicking "Enquire Now" on a service card
  serviceLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const chosenService = link.getAttribute("data-service");
      if (tripTypeSelect && chosenService) {
        tripTypeSelect.value = chosenService;
      }
    });
  });

  // Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Booking Enquiry Form -> WhatsApp with pre-filled details
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const customerName = document.getElementById("customerName").value.trim();
      const phoneNumber = document.getElementById("phoneNumber").value.trim();
      const travelDate = document.getElementById("travelDate").value.trim();
      const pickupLocation = document.getElementById("pickupLocation").value.trim();
      const destination = document.getElementById("destination").value.trim();
      const tripType = tripTypeSelect ? tripTypeSelect.value : "General Enquiry";

      if (!customerName || !phoneNumber || !travelDate || !pickupLocation || !destination) {
        setFeedback("Please fill in your name, phone number, travel date, pickup location, and destination.", "error");
        return;
      }

      const digitsOnly = phoneNumber.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        setFeedback("Please enter a valid 10-digit phone number.", "error");
        return;
      }

      const messageLines = [
        "Hello BABYSONS TOURIST BUS,",
        "I would like to enquire about booking your 32 Seater Tourist Bus.",
        "",
        `Customer Name: ${customerName}`,
        `Phone Number: ${phoneNumber}`,
        `Travel Date: ${travelDate}`,
        `Pickup Location: ${pickupLocation}`,
        `Destination: ${destination}`,
        `Trip Type: ${tripType}`
      ];

      const whatsappUrl = `https://wa.me/919995477795?text=${encodeURIComponent(
        messageLines.join("\n")
      )}`;

      setFeedback("Opening WhatsApp with your pre-filled booking enquiry...", "success");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setFeedback(message, type) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
  }
});
