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
    ".card, .gallery-item, .about-text, .about-image, .rentals-content, .contact-info, .preview-card, .rentals-image-container, .map-and-form"
  );

  // Add class to elements for animation
  scrollElements.forEach((el) => el.classList.add("scroll-animate"));

  const scrollObserverOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, scrollObserverOptions);

  scrollElements.forEach((el) => {
    scrollObserver.observe(el);
  });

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
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          if (scrolled < window.innerHeight) {
            heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
          }
          ticking = false;
        });
        ticking = true;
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

  // Sales page category tab switching
  const salesTabs = document.querySelectorAll(".sales-tab");
  const instrumentCategories = document.querySelectorAll(
    ".instrument-category"
  );

  const getPanelForTab = (tab) => {
    const cat = tab.getAttribute("data-category");
    if (!cat) {
      console.warn("[Sales Tabs] Tab missing data-category attribute:", tab);
      return null;
    }
    const panel =
      document.querySelector(`#tabpanel-${cat}`) ||
      document.querySelector(`.instrument-category[data-category="${cat}"]`);
    if (!panel) {
      console.warn("[Sales Tabs] No matching panel for category:", cat);
      return null;
    }
    return panel;
  };

  const setPanelVisibility = (panel, active) => {
    panel.classList.toggle("active", active);
    if (active) {
      panel.removeAttribute("hidden");
      panel.setAttribute("aria-hidden", "false");
    } else {
      panel.setAttribute("hidden", "");
      panel.setAttribute("aria-hidden", "true");
    }
  };

  const activateTab = (tab) => {
    const panel = getPanelForTab(tab);
    if (!panel) return; // guard
    // Update tabs selection state
    salesTabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", isActive ? "true" : "false");
      t.setAttribute("tabindex", isActive ? "0" : "-1");
    });
    // Update panels
    instrumentCategories.forEach((p) => setPanelVisibility(p, p === panel));
  };

  const initTabs = () => {
    if (!salesTabs.length) return;
    // Ensure roles & ids
    salesTabs.forEach((tab) => {
      if (!tab.id)
        tab.id =
          "tab-" +
          (tab.getAttribute("data-category") ||
            Math.random().toString(36).slice(2));
      tab.setAttribute("role", "tab");
      tab.setAttribute("type", "button");
      const cat = tab.getAttribute("data-category");
      if (cat) tab.setAttribute("aria-controls", `tabpanel-${cat}`);
    });
    instrumentCategories.forEach((panel) => {
      panel.setAttribute("role", "tabpanel");
      const cat = panel.getAttribute("data-category");
      if (cat) panel.id = panel.id || `tabpanel-${cat}`;
      // Link back via aria-labelledby if possible
      const tab = Array.from(salesTabs).find(
        (t) => t.getAttribute("data-category") === cat
      );
      if (tab) panel.setAttribute("aria-labelledby", tab.id);
    });
    // Determine active tab (class .active) else default first
    let activeTab =
      Array.from(salesTabs).find((t) => t.classList.contains("active")) ||
      salesTabs[0];
    salesTabs.forEach((t) => {
      const isActive = t === activeTab;
      t.setAttribute("aria-selected", isActive ? "true" : "false");
      t.setAttribute("tabindex", isActive ? "0" : "-1");
    });
    instrumentCategories.forEach((panel) => {
      const isActive =
        panel.getAttribute("data-category") ===
        activeTab.getAttribute("data-category");
      setPanelVisibility(panel, isActive);
    });
  };

  if (salesTabs.length) {
    initTabs();

    salesTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        if (tab.getAttribute("aria-selected") === "true") return;
        activateTab(tab);
        tab.focus();
      });

      tab.addEventListener("keydown", (e) => {
        const key = e.key;
        const tabsArray = Array.from(salesTabs);
        const currentIndex = tabsArray.indexOf(tab);
        let targetIndex = null;
        if (key === "ArrowRight")
          targetIndex = (currentIndex + 1) % tabsArray.length;
        else if (key === "ArrowLeft")
          targetIndex =
            (currentIndex - 1 + tabsArray.length) % tabsArray.length;
        else if (key === "Home") targetIndex = 0;
        else if (key === "End") targetIndex = tabsArray.length - 1;
        else if (key === "Enter" || key === " ") {
          e.preventDefault();
          // Activate currently focused tab
          activateTab(tab);
          return;
        }
        if (targetIndex !== null) {
          e.preventDefault();
          const targetTab = tabsArray[targetIndex];
          // Move focus only (do not activate yet)
          salesTabs.forEach((t) =>
            t.setAttribute("tabindex", t === targetTab ? "0" : "-1")
          );
          targetTab.focus();
        }
      });
    });
  }
});
