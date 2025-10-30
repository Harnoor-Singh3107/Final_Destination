document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================
    // 1. DYNAMIC LOGIN STATE MANAGER (Runs first)
    ========================================================== */
  function checkLoginState() {
    // Get the state from the browser's local storage
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    const loggedOutNav = document.getElementById("logged-out-nav");
    const loggedInNav = document.getElementById("logged-in-nav");
    const signOutBtn = document.getElementById("sign-out-btn");

    if (isLoggedIn) {
      // Show the profile menu, hide the login button
      if (loggedOutNav) loggedOutNav.style.display = "none";
      if (loggedInNav) loggedInNav.style.display = "flex";

      // Set up the sign out button listener
      // MODIFIED LOGIC INSIDE checkLoginState() in main.js

      if (signOutBtn) {
        signOutBtn.addEventListener("click", (e) => {
          e.preventDefault();
          // Clear BOTH the login flag AND the user data
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("currentUser"); // <--- IMPORTANT ADDITION

          // Redirect to index.html after sign out
          window.location.href = "index.html";
        });
      }
    } else {
      // Show the login button, hide the profile menu
      if (loggedOutNav) loggedOutNav.style.display = "flex";
      if (loggedInNav) loggedInNav.style.display = "none";
    }
  }

  checkLoginState();

  /* ==========================================================
    // 2. GLOBAL UI & NAVIGATION (Header Sticky/Mobile Menu)
    ========================================================== */
  const header = document.querySelector("header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav_links");

  // Mobile Menu Toggle
  if (menuToggle) {
    menuToggle.addEventListener("change", () => {
      if (menuToggle.checked) {
        navLinks.classList.add("open");
      } else {
        navLinks.classList.remove("open");
      }
    });
  }

  // Sticky Header Effect
  window.addEventListener("scroll", () => {
    if (header) {
      if (window.scrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  /* ==========================================================
    // 3. HERO SECTION SLIDER (Automatic & Manual)
    ========================================================== */
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    // Ensure index wraps around
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Update slides (using basic display toggle)
    slides.forEach((slide, i) => {
      slide.style.display = i === currentSlide ? "flex" : "none";
    });

    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // Start auto sliding
  function startSlideShow() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  }

  if (slides.length > 0) {
    // Manual navigation buttons
    prevBtn.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startSlideShow();
    });
    nextBtn.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      startSlideShow();
    });

    // Dot navigation
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startSlideShow();
      });
    });

    // Initialize and start
    showSlide(currentSlide);
    startSlideShow();
  }

  /* ==========================================================
    // 4. "WHY CHOOSE US" IMAGE CATEGORY SWITCHER
    ========================================================== */
  const categoryButtons = document.querySelectorAll(".category-buttons button");

  // Map of image sources using your original file names
  const imageMap = {
    Mountain: {
      main: "Images/mountain1.jpg",
      small1: "Images/mountain2.jpg",
      small2: "Images/mountain3.jpg",
    },
    Beach: {
      main: "Images/beach1.jpg",
      small1: "Images/beach2.jpg",
      small2: "Images/beach3.jpg",
    },
    Island: {
      main: "Images/island1.jpg",
      small1: "Images/island2.jpg",
      small2: "Images/island3.jpg",
    },
    Museum: {
      main: "Images/museum1.jpg",
      small1: "Images/museum2.jpg",
      small2: "Images/museum3.jpg",
    },
    Legacy: {
      main: "Images/legacy1.jpg",
      small1: "Images/legacy2.jpg",
      small2: "Images/legacy3.jpg",
    },
    History: {
      main: "Images/history1.jpg",
      small1: "Images/history2.jpg",
      small2: "Images/history3.jpg",
    },
  };

  const mainImage = document.getElementById("main-image");
  const smallImage1 = document.getElementById("small-image-1");
  const smallImage2 = document.getElementById("small-image-2");

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove 'active' class from all buttons
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      // Add 'active' class to the clicked button
      button.classList.add("active");

      const category = button.textContent;
      const images = imageMap[category];

      // Update the image sources
      if (images) {
        mainImage.src = images.main;
        smallImage1.src = images.small1;
        smallImage2.src = images.small2;
      }
    });
  });

  /* ==========================================================
    // 5. PACKAGES HORIZONTAL SLIDER
    ========================================================== */
  const slider = document.getElementById("package-slider");
  const packageNextBtn = document.querySelector(
    ".packages-section .next-button"
  );
  const packagePrevBtn = document.querySelector(
    ".packages-section .prev-button"
  );
  const itemWidth = 300; // Match the CSS width of .item
  const gap = 20; // Match the CSS gap of .slider

  if (slider) {
    packageNextBtn.addEventListener("click", () => {
      slider.scrollLeft += itemWidth + gap;
    });

    packagePrevBtn.addEventListener("click", () => {
      slider.scrollLeft -= itemWidth + gap;
    });
  }
});
