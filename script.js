const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const header = document.querySelector(".site-header");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("show");
  });
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header?.classList.add("scrolled");
  } else {
    header?.classList.remove("scrolled");
  }
});

// FAQ
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  if (question) {
    question.addEventListener("click", () => {
      faqItems.forEach(faq => {
        if (faq !== item) faq.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  }
});

// WhatsApp Number
const whatsappNumber = "919876543210"; // apna whatsapp number yahan country code ke saath daalo

function openWhatsApp(message) {
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
}

function redirectWhatsApp(event, formSource = "Website Inquiry") {
  event.preventDefault();

  const name = document.getElementById("quick-name")?.value || "";
  const phone = document.getElementById("quick-phone")?.value || "";
  const email = document.getElementById("quick-email")?.value || "";
  const service = document.getElementById("quick-service")?.value || "";

  const message = `New Lead from ${formSource}
Name: ${name}
Phone: ${phone}
Email: ${email}
Interested Service: ${service}`;

  openWhatsApp(message);
}

function contactWhatsApp(event) {
  event.preventDefault();

  const name = document.getElementById("contactName")?.value || "";
  const phone = document.getElementById("contactPhone")?.value || "";
  const email = document.getElementById("contactEmail")?.value || "";
  const country = document.getElementById("contactCountry")?.value || "";
  const service = document.getElementById("contactService")?.value || "";
  const timeline = document.getElementById("contactTimeline")?.value || "";
  const messageText = document.getElementById("contactMessage")?.value || "";

  const message = `New Lead from Contact Page
Name: ${name}
Phone: ${phone}
Email: ${email}
Preferred Country: ${country}
Service: ${service}
Timeline: ${timeline}
Message: ${messageText}`;

  openWhatsApp(message);
}

// Services filter
const filterButtons = document.querySelectorAll(".filter-btn");
const filterItems = document.querySelectorAll(".filter-item");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    filterItems.forEach(item => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Modal
const modal = document.getElementById("serviceModal");
const openModalButtons = document.querySelectorAll(".open-modal-btn");
const closeModalButtons = document.querySelectorAll(".close-modal");
const modalServiceTitle = document.getElementById("modalServiceTitle");
const selectedServiceInput = document.getElementById("selectedService");
const serviceTypeDropdown = document.getElementById("serviceType");

openModalButtons.forEach(button => {
  button.addEventListener("click", () => {
    const serviceName = button.getAttribute("data-service");

    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    if (modalServiceTitle) modalServiceTitle.textContent = serviceName + " Inquiry";
    if (selectedServiceInput) selectedServiceInput.value = serviceName;
    if (serviceTypeDropdown) serviceTypeDropdown.value = serviceName;
  });
});

closeModalButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// Services form
const serviceInquiryForm = document.getElementById("serviceInquiryForm");
if (serviceInquiryForm) {
  serviceInquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const service = document.getElementById("serviceType")?.value || document.getElementById("selectedService")?.value || "";
    const name = document.getElementById("serviceName")?.value || "";
    const phone = document.getElementById("servicePhone")?.value || "";
    const email = document.getElementById("serviceEmail")?.value || "";
    const country = document.getElementById("serviceCountry")?.value || "";
    const readiness = document.getElementById("serviceBudget")?.value || "";
    const messageText = document.getElementById("serviceMessage")?.value || "";

    const message = `New Lead from Services Page
Service: ${service}
Name: ${name}
Phone: ${phone}
Email: ${email}
Preferred Country: ${country}
Readiness: ${readiness}
Message: ${messageText}`;

    openWhatsApp(message);
  });
}

// Reveal
const revealElements = document.querySelectorAll(
  ".section-heading, .service-card, .feature-box, .process-box, .testimonial-card, .brand-box, .contact-card, .glass-card, .premium-box, .faq-item"
);

revealElements.forEach((el, index) => {
  el.classList.add("reveal");
  el.classList.add(`delay-${(index % 4) + 1}`);
});

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.88;

  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Counter
function animateCounter(el, target, suffix = "") {
  let start = 0;
  const duration = 1800;
  const increment = target / (duration / 16);

  function updateCounter() {
    start += increment;
    if (start < target) {
      el.textContent = Math.floor(start).toLocaleString() + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      el.textContent = target.toLocaleString() + suffix;
    }
  }

  updateCounter();
}

window.addEventListener("load", () => {
  const pointCards = document.querySelectorAll(".point-card strong");
  pointCards.forEach(card => {
    const text = card.textContent.trim();

    if (text.includes("10,000+")) {
      card.classList.add("counter");
      card.textContent = "0+";
      animateCounter(card, 10000, "+");
    }

    if (text.includes("98%")) {
      card.classList.add("counter");
      card.textContent = "0%";
      animateCounter(card, 98, "%");
    }

    if (text.includes("24/7")) {
      card.textContent = "24/7";
    }
  });
});

// Floating WhatsApp
window.addEventListener("DOMContentLoaded", () => {
  const waBtn = document.createElement("a");
  waBtn.href = `https://wa.me/${whatsappNumber}`;
  waBtn.target = "_blank";
  waBtn.className = "floating-whatsapp";
  waBtn.setAttribute("aria-label", "Chat on WhatsApp");
  waBtn.innerHTML = "💬";
  document.body.appendChild(waBtn);
});