document.addEventListener("DOMContentLoaded", () => {
  // Nav toggle for mobile
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector("nav ul");
  const body = document.body;

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isNavOpen = navList.classList.toggle("active");
      navToggle.classList.toggle("nav-open", isNavOpen);
      body.classList.toggle("nav-open", isNavOpen);
    });
  }
  // Scroll-triggered animations
  const scrollElements = document.querySelectorAll(
    ".card, .gallery-item, .about-text, .about-image, .rentals-content, .contact-info, .preview-card, .service-item, .rentals-image-container, .map-and-form"
  );

  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <=
      (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };

  const displayScrollElement = (element) => {
    element.classList.add("visible");
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.25)) {
        displayScrollElement(el);
      }
    });
  };

  // Add class to elements for animation
  scrollElements.forEach((el) => el.classList.add("scroll-animate"));

  window.addEventListener("scroll", () => {
    handleScrollAnimation();
  });

  // Initial check
  handleScrollAnimation();

  // Function to dynamically assign view transition names
  const assignTransitionNames = (selector, prefix) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.style.viewTransitionName = `${prefix}-${index + 1}`;
    });
  };

  // Assign transition names if view transitions are supported
  if ("startViewTransition" in document) {
    assignTransitionNames(".gallery-item", "gallery");
    assignTransitionNames(".card", "service");
    assignTransitionNames(".preview-card", "preview");
  }

  // Parallax effect for hero image (only on home page)
  const heroImg = document.querySelector(".hero-img");
  if (heroImg) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    });
  }

  // Highlight current page in navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
