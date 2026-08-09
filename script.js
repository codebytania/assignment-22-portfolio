/* =====================================================
   PORTFOLIO JAVASCRIPT
   Tania - Full Stack Developer
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* =================================================
       NAVBAR ACTIVE LINK ON SCROLL
    ================================================= */

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);

  updateActiveLink();

  /* =================================================
       CLOSE MOBILE NAVBAR AFTER CLICK
    ================================================= */

  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bootstrapCollapse =
          bootstrap.Collapse.getInstance(navbarCollapse);

        if (bootstrapCollapse) {
          bootstrapCollapse.hide();
        }
      }
    });
  });

  /* =================================================
       NAVBAR SHADOW ON SCROLL
    ================================================= */

  const navbar = document.querySelector(".navbar");

  function navbarScrollEffect() {
    if (window.scrollY > 30) {
      navbar.style.boxShadow = "0 8px 30px rgba(17, 24, 39, 0.08)";
    } else {
      navbar.style.boxShadow = "none";
    }
  }

  window.addEventListener("scroll", navbarScrollEffect);

  navbarScrollEffect();

  /* =================================================
       SCROLL REVEAL ANIMATION
    ================================================= */

  const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .experience-card, .about-box, .education-card, .contact-card",
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");

    revealObserver.observe(element);
  });

  /* =================================================
       SMOOTH SCROLL FOR ANCHOR LINKS
    ================================================= */

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      if (targetId === "#") {
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        const navbarHeight = document.querySelector(".navbar").offsetHeight;

        const targetPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  /* =================================================
       CURRENT YEAR IN FOOTER
    ================================================= */

  const footerYear = document.querySelector(".footer-bottom p");

  if (footerYear) {
    const currentYear = new Date().getFullYear();

    footerYear.innerHTML = `© ${currentYear} Tania. All Rights Reserved.`;
  }

  /* =================================================
       TYPING EFFECT
    ================================================= */

  const developerText = document.querySelector(".hero-section h2 span");

  if (developerText) {
    const words = ["Developer", "Designer", "Problem Solver"];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (!deleting) {
        developerText.textContent = currentWord.substring(
          0,
          characterIndex + 1,
        );

        characterIndex++;

        if (characterIndex === currentWord.length) {
          deleting = true;

          setTimeout(typeEffect, 1600);

          return;
        }
      } else {
        developerText.textContent = currentWord.substring(
          0,
          characterIndex - 1,
        );

        characterIndex--;

        if (characterIndex === 0) {
          deleting = false;

          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      setTimeout(typeEffect, deleting ? 60 : 100);
    }

    typeEffect();
  }

  /* =================================================
       PROJECT LINK PLACEHOLDER
    ================================================= */

  const projectLinks = document.querySelectorAll(".project-link");

  projectLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");

      if (!href || href === "#") {
        event.preventDefault();

        alert("Project link will be added soon.");
      }
    });
  });

  /* =================================================
       CONTACT LINK PLACEHOLDER
    ================================================= */

  const placeholderLinks = document.querySelectorAll(
    '.social-links a[href="#"], .footer-socials a[href="#"]',
  );

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});

/* =====================================================
   ADD REVEAL ANIMATION STYLES
===================================================== */

const revealStyle = document.createElement("style");

revealStyle.innerHTML = `

    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition:
            opacity 0.7s ease,
            transform 0.7s ease;
    }

    .reveal.show {
        opacity: 1;
        transform: translateY(0);
    }

`;

document.head.appendChild(revealStyle);
