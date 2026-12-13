
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuBtn.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuBtn.textContent = isOpen ? "×" : "☰";
});

// Close mobile menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Elegant scroll animations
if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });
    },
    {
      threshold: 0.12
    }
  );

  document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
  });

} else {

  document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("visible");
  });

}



// HIGH QUALITY CERTIFICATE POPUP

function openCertificate(image) {

  const modal = document.getElementById("certificateModal");
  const modalImage = document.getElementById("modalCertificate");

  // Load the original image file
  modalImage.src = image.getAttribute("src");
  modalImage.alt = image.alt;

  modal.classList.add("active");

  document.body.style.overflow = "hidden";
}

function closeCertificate() {

  const modal = document.getElementById("certificateModal");

  modal.classList.remove("active");

  document.body.style.overflow = "";
}

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closeCertificate();
  }

});


// Close popup using ESC key

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeCertificate();
  }
});
