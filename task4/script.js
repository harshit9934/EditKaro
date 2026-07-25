// Video Data
const videoData = [
  {
    id: 1,
    title: "Instagram Reel - Fashion Brand",
    category: "short-form",
    description:
      "Engaging 15-second reel for a fashion brand with trendy transitions and music sync.",
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 2,
    title: "YouTube Documentary - Travel Vlog",
    category: "long-form",
    description:
      "20-minute travel documentary with cinematic storytelling and professional color grading.",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 3,
    title: "Gaming Montage - Valorant Highlights",
    category: "gaming",
    description:
      "High-energy gaming montage with sync beats and impressive gameplay moments.",
    thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: 4,
    title: "Football Edit - Messi Tribute",
    category: "football",
    description:
      "Emotional tribute video with slow-motion effects and powerful soundtrack.",
    thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
  {
    id: 5,
    title: "eCommerce Product Ad - Smart Watch",
    category: "ecommerce",
    description:
      "Product showcase video with 3D-like effects and compelling call-to-action.",
    thumbnail: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  },
  {
    id: 6,
    title: "Documentary - Local Artist Story",
    category: "documentary",
    description:
      "Inspiring documentary about a local artist's journey and creative process.",
    thumbnail: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  },
  {
    id: 7,
    title: "Color Grading - Cinematic Look",
    category: "color-grading",
    description:
      "Before/after showcase of professional color grading services.",
    thumbnail: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
  },
  {
    id: 8,
    title: "Anime Edit - Attack on Titan",
    category: "anime",
    description:
      "Dynamic anime edit with intense action sequences and epic music.",
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 9,
    title: "TikTok Ad - Food Delivery",
    category: "ads",
    description:
      "Viral-style advertisement for food delivery app with trending effects.",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 10,
    title: "Short-form - Fitness Motivation",
    category: "short-form",
    description:
      "Motivational fitness content with high-energy editing and inspiring quotes.",
    thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: 11,
    title: "Long-form - Tech Review",
    category: "long-form",
    description:
      "In-depth tech product review with professional b-roll and graphics.",
    thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
  {
    id: 12,
    title: "Gaming - FPS Tournament",
    category: "gaming",
    description:
      "Tournament highlight reel with player interviews and match analysis.",
    thumbnail: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  },
  {
    id: 13,
    title: "Football - World Cup Highlights",
    category: "football",
    description:
      "World Cup compilation with iconic moments and celebration edits.",
    thumbnail: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  },
  {
    id: 14,
    title: "eCommerce - Beauty Products",
    category: "ecommerce",
    description: "Luxury beauty brand advertisement with elegant transitions.",
    thumbnail: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
  },
  {
    id: 15,
    title: "Documentary - Wildlife Conservation",
    category: "documentary",
    description:
      "Nature documentary with breathtaking footage and environmental message.",
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 16,
    title: "Color Grading - Moody Portrait",
    category: "color-grading",
    description:
      "Portrait photography color grading with moody atmospheric tones.",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 17,
    title: "Anime - AMV Romance",
    category: "anime",
    description: "Romantic anime music video with emotional storytelling.",
    thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: 18,
    title: "Ad - Real Estate Promotion",
    category: "ads",
    description:
      "Real estate promotional video with drone footage and property tours.",
    thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
];

// DOM Elements
const videoGrid = document.getElementById("videoGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.getElementById("contactForm");

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderVideos("all");
  setupEventListeners();
  setupScrollAnimations();
});

// Render Videos
function renderVideos(filter) {
  videoGrid.innerHTML = "";

  const filteredVideos =
    filter === "all"
      ? videoData
      : videoData.filter((video) => video.category === filter);

  filteredVideos.forEach((video, index) => {
    const videoCard = createVideoCard(video, index);
    videoGrid.appendChild(videoCard);
  });

  // Animate cards in
  animateCards();
}

// Create Video Card
function createVideoCard(video, index) {
  const card = document.createElement("div");
  card.className = "video-card";
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.dataset.category = video.category;

  card.innerHTML = `
        <div class="video-thumbnail" style="background: ${video.thumbnail}">
            <div class="play-icon">
                <svg viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
            </div>
        </div>
        <div class="video-info">
            <div class="video-category">${formatCategory(video.category)}</div>
            <div class="video-title">${video.title}</div>
            <div class="video-description">${video.description}</div>
        </div>
    `;

  card.addEventListener("click", () => openLightbox(video));

  return card;
}

// Format Category
function formatCategory(category) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Animate Cards
function animateCards() {
  const cards = document.querySelectorAll(".video-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 100);
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderVideos(btn.dataset.filter);
    });
  });

  // Lightbox close
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Escape key to close lightbox
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Mobile menu toggle
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close mobile menu on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });

  // Contact form
  contactForm.addEventListener("submit", handleFormSubmit);

  // Navbar scroll effect
  window.addEventListener("scroll", handleNavbarScroll);
}

// Open Lightbox
function openLightbox(video) {
  lightboxTitle.textContent = video.title;
  lightboxCategory.textContent = formatCategory(video.category);
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close Lightbox
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

// Handle Form Submit
function handleFormSubmit(e) {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);

  // Show success message (in real app, send to server)
  alert("Thank you for your message! We will get back to you soon.");
  contactForm.reset();
}

// Handle Navbar Scroll
function handleNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 10, 18, 0.98)";
    navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.3)";
  } else {
    navbar.style.background = "rgba(15, 15, 26, 0.95)";
    navbar.style.boxShadow = "none";
  }
}

// Setup Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe service cards
  const serviceCards = document.querySelectorAll(".service-card");
  serviceCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    observer.observe(card);
  });

  // Observe contact items
  const contactItems = document.querySelectorAll(".contact-item");
  contactItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-30px)";
    item.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    observer.observe(item);
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
