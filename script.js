  
  AOS.init({ once: true, duration: 800 });

function createCaptureCloseButton(onClose) {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Fermer la capture");
  button.textContent = "×";
  button.style.position = "absolute";
  button.style.top = "12px";
  button.style.right = "12px";
  button.style.width = "40px";
  button.style.height = "40px";
  button.style.display = "flex";
  button.style.alignItems = "center";
  button.style.justifyContent = "center";
  button.style.background = "rgba(0, 0, 0, 0.65)";
  button.style.color = "white";
  button.style.border = "none";
  button.style.borderRadius = "50%";
  button.style.fontSize = "28px";
  button.style.lineHeight = "1";
  button.style.cursor = "pointer";
  button.style.zIndex = "1";
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    onClose();
  });
  return button;
}

function showCaptureViewer(imagePaths, title) {
  const images = imagePaths.filter(img => img && img.trim() !== "");
  let currentIndex = 0;
  const previousOverflow = document.body.style.overflow;
  const previouslyFocusedElement = document.activeElement;

  const overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "rgba(248, 250, 252, 0.96)";
  overlay.style.display = "flex";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.zIndex = "9999";

  const modal = document.createElement("div");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "capture-dialog-title");
  modal.style.position = "relative";
  modal.style.display = "flex";
  modal.style.flexDirection = "column";
  modal.style.gap = "16px";
  modal.style.boxSizing = "border-box";
  modal.style.background = "transparent";
  modal.style.padding = "0";
  modal.style.width = "94%";
  modal.style.maxWidth = "1000px";
  modal.style.height = "85vh";
  modal.style.maxHeight = "90vh";
  modal.style.boxShadow = "none";

  const heading = document.createElement("h3");
  heading.id = "capture-dialog-title";
  heading.textContent = title;
  heading.style.color = "#1e293b";
  heading.style.margin = "0";
  heading.style.paddingRight = "48px";
  heading.style.fontSize = "1.2rem";
  heading.style.textAlign = "center";
  modal.appendChild(heading);

  const imageFrame = document.createElement("div");
  imageFrame.style.position = "relative";
  imageFrame.style.flex = "1";
  imageFrame.style.minHeight = "0";
  imageFrame.style.overflow = "hidden";
  imageFrame.style.borderRadius = "0";
  imageFrame.style.background = "transparent";

  const imageViewport = document.createElement("div");
  imageViewport.className = "capture-image-viewport";
  imageViewport.setAttribute("role", "region");
  imageViewport.setAttribute("aria-label", "Aperçu de la capture");
  imageViewport.setAttribute("tabindex", "0");
  imageViewport.style.display = "flex";
  imageViewport.style.alignItems = "flex-start";
  imageViewport.style.justifyContent = "center";
  imageViewport.style.width = "100%";
  imageViewport.style.height = "100%";
  imageViewport.style.overflow = "auto";
  imageViewport.style.position = "relative";

  const image = document.createElement("img");
  image.alt = `${title} - Capture ${currentIndex + 1}`;
  image.hidden = true;
  image.style.display = "block";
  image.style.width = "auto";
  image.style.maxWidth = "100%";
  image.style.height = "auto";
  image.style.margin = "auto";
  image.style.borderRadius = "10px";
  image.style.boxShadow = "0 12px 32px rgba(0, 0, 0, 0.3)";

  imageViewport.appendChild(image);

  const imageStatus = document.createElement("p");
  imageStatus.setAttribute("role", "status");
  imageStatus.setAttribute("aria-live", "polite");
  imageStatus.textContent = "Chargement de la capture...";
  imageStatus.style.position = "absolute";
  imageStatus.style.top = "50%";
  imageStatus.style.left = "50%";
  imageStatus.style.transform = "translate(-50%, -50%)";
  imageStatus.style.margin = "0";
  imageStatus.style.color = "#334155";
  imageStatus.style.textAlign = "center";
  imageStatus.style.pointerEvents = "none";
  imageViewport.appendChild(imageStatus);

  image.onload = () => {
    image.hidden = false;
    imageStatus.hidden = true;
  };
  image.onerror = () => {
    image.hidden = true;
    imageStatus.textContent = "Impossible de charger cette capture.";
    imageStatus.hidden = false;
  };
  image.src = images[currentIndex];
  imageFrame.appendChild(imageViewport);

  const counter = document.createElement("div");
  counter.textContent = `${currentIndex + 1} / ${images.length}`;
  counter.setAttribute("aria-live", "polite");
  counter.style.position = "absolute";
  counter.style.right = "14px";
  counter.style.bottom = "14px";
  counter.style.padding = "6px 10px";
  counter.style.borderRadius = "20px";
  counter.style.background = "rgba(0, 0, 0, 0.7)";
  counter.style.color = "white";
  counter.style.fontSize = "0.9rem";
  if (images.length > 1) {
    imageFrame.appendChild(counter);
  }

  const changeImage = (step) => {
    currentIndex = (currentIndex + step + images.length) % images.length;
    image.hidden = true;
    imageStatus.textContent = "Chargement de la capture...";
    imageStatus.hidden = false;
    image.src = images[currentIndex];
    image.alt = `${title} - Capture ${currentIndex + 1}`;
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
    imageViewport.scrollTop = 0;
    imageViewport.scrollLeft = 0;
  };

  const createArrowButton = (symbol, label, side, step) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.textContent = symbol;
    button.style.position = "absolute";
    button.style.top = "50%";
    button.style[side] = "14px";
    button.style.transform = "translateY(-50%)";
    button.style.width = "48px";
    button.style.height = "48px";
    button.style.border = "none";
    button.style.borderRadius = "50%";
    button.style.background = "rgba(0, 0, 0, 0.7)";
    button.style.color = "white";
    button.style.fontSize = "30px";
    button.style.cursor = "pointer";
    button.style.zIndex = "1";
    button.addEventListener("click", () => changeImage(step));
    imageFrame.appendChild(button);
  };

  if (images.length > 1) {
    createArrowButton("‹", "Photo précédente", "left", -1);
    createArrowButton("›", "Photo suivante", "right", 1);
  }
  modal.appendChild(imageFrame);

  const instructions = document.createElement("p");
  instructions.textContent = images.length > 1
    ? "Utilisez ← et → pour changer de capture · Échap pour fermer"
    : "Appuyez sur Échap pour fermer";
  instructions.style.color = "#64748b";
  instructions.style.fontSize = "0.85rem";
  instructions.style.textAlign = "center";
  instructions.style.margin = "0";
  modal.appendChild(instructions);

  function closeOverlay() {
    if (overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", handleKeydown);
    if (previouslyFocusedElement && typeof previouslyFocusedElement.focus === "function") {
      previouslyFocusedElement.focus();
    }
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeOverlay();
    } else if (event.key === "ArrowRight" && images.length > 1) {
      event.preventDefault();
      changeImage(1);
    } else if (event.key === "ArrowLeft" && images.length > 1) {
      event.preventDefault();
      changeImage(-1);
    } else if (event.key === "Tab") {
      const focusableElements = modal.querySelectorAll('button:not([disabled]), [tabindex="0"]');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }

  const closeButton = createCaptureCloseButton(closeOverlay);
  modal.appendChild(closeButton);
  overlay.appendChild(modal);

  overlay.onclick = (event) => {
    if (event.target === overlay) {
      closeOverlay();
    }
  };

  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", handleKeydown);
  document.body.appendChild(overlay);
  closeButton.focus();
}

function showRealpImage(img1, img2, img3, title) {
  showCaptureViewer([img1, img2, img3], title);
}

function showRealImage(imagePath, title) {
  showCaptureViewer([imagePath], title);
}

  // Particles
  function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.width = `${Math.random() * 4 + 1}px`;
      p.style.height = p.style.width;
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 20}s`;
      p.style.animationDuration = `${15 + Math.random() * 20}s`;
      container.appendChild(p);
    }
  }
  createParticles();

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 70, behavior: 'smooth' });
    }
  }
  window.scrollToSection = scrollToSection;

  // Active link
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 100) current = section.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  function showToast(msg, isError = false) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = isError ? '#ef4444' : '#10b981';
    toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> ${msg}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }
  
