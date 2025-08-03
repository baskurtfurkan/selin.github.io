// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", function () {
  // Load dynamic content from admin panel
  loadDynamicContent();

  // Smooth scrolling functionality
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

  // Form submission handling
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const name = formData.get("name");
      const email = formData.get("email");
      const phone = formData.get("phone");
      const subject = formData.get("subject");
      const message = formData.get("message");

      // Simulate form submission
      setTimeout(() => {
        // Show success message
        const successMessage = document.getElementById("successMessage");
        if (successMessage) {
          successMessage.classList.remove("hidden");
        }

        // Reset form
        this.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
          if (successMessage) {
            successMessage.classList.add("hidden");
          }
        }, 5000);

        // In a real implementation, you would send this data to your backend
        console.log("Form data:", {
          name,
          email,
          phone,
          subject,
          message,
        });
      }, 1000);
    });
  }

  // Add active state to navigation
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("text-purple-600");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("text-purple-600");
      }
    });
  });
});

// Load dynamic content from JSON file
async function loadDynamicContent() {
  try {
    // Load data from JSON file
    const response = await fetch("data/site-data.json");
    const siteData = await response.json();

    // Update profile information
    if (siteData.profile) {
      updateProfileInfo(siteData.profile);
    }

    // Update contact information
    if (siteData.contact) {
      updateContactInfo(siteData.contact);
    }

    // Update about section
    if (siteData.about) {
      updateAboutInfo(siteData.about);
    }

    // Update services
    if (siteData.services) {
      updateServices(siteData.services);
    }
  } catch (error) {
    console.error("Error loading site data:", error);
    // Fallback to localStorage if JSON file fails
    loadFromLocalStorage();
  }
}

// Update profile information
function updateProfileInfo(profile) {
  if (profile.fullName) {
    const nameElements = document.querySelectorAll("h1");
    nameElements.forEach((el) => {
      if (el.textContent.includes("Gülçin Selin Uysal")) {
        el.textContent = profile.fullName;
      }
    });
  }

  if (profile.title) {
    const titleElements = document.querySelectorAll("p");
    titleElements.forEach((el) => {
      if (el.textContent.includes("Psikolojik Danışman & Rehber Öğretmen")) {
        el.textContent = profile.title;
      }
    });
  }

  if (profile.description) {
    const descElements = document.querySelectorAll("p");
    descElements.forEach((el) => {
      if (el.textContent.includes("Bireysel gelişim yolculuğunuzda")) {
        el.textContent = profile.description;
      }
    });
  }
}

// Update contact information
function updateContactInfo(contact) {
  if (contact.email) {
    const emailElements = document.querySelectorAll("p");
    emailElements.forEach((el) => {
      if (el.textContent.includes("gulcin.selin.uysal@email.com")) {
        el.textContent = contact.email;
      }
    });
  }

  if (contact.phone) {
    const phoneElements = document.querySelectorAll("p");
    phoneElements.forEach((el) => {
      if (el.textContent.includes("+90 (555) 123 45 67")) {
        el.textContent = contact.phone;
      }
    });
  }

  if (contact.address) {
    const addressElements = document.querySelectorAll("p");
    addressElements.forEach((el) => {
      if (el.textContent.includes("İstanbul, Türkiye")) {
        el.textContent = contact.address;
      }
    });
  }

  if (contact.hours) {
    const hoursElements = document.querySelectorAll("p");
    hoursElements.forEach((el) => {
      if (el.textContent.includes("Pazartesi - Cuma: 09:00 - 18:00")) {
        el.textContent = contact.hours;
      }
    });
  }
}

// Update about section
function updateAboutInfo(about) {
  if (about.aboutText) {
    const aboutElements = document.querySelectorAll("p");
    aboutElements.forEach((el) => {
      if (el.textContent.includes("Merhaba, ben Gülçin Selin Uysal")) {
        el.textContent = about.aboutText;
      }
    });
  }

  if (about.expertise) {
    const expertiseContainer = document.querySelector(".bg-purple-50 ul");
    if (expertiseContainer) {
      const expertiseList = about.expertise
        .split("\n")
        .filter((item) => item.trim());
      expertiseContainer.innerHTML = expertiseList
        .map((item) => `<li>${item}</li>`)
        .join("");
    }
  }
}

// Update services
function updateServices(services) {
  if (services.length > 0) {
    const servicesContainer = document.querySelector("#hizmetler .grid");
    if (servicesContainer) {
      servicesContainer.innerHTML = services
        .map(
          (service) => `
                <div class="bg-white card-shadow rounded-lg p-8 text-center hover:transform hover:scale-105 transition-all">
                    <div class="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span class="text-2xl">${service.icon}</span>
                    </div>
                    <h3 class="text-xl font-semibold mb-4 text-gray-800">${service.title}</h3>
                    <p class="text-gray-600">${service.description}</p>
                </div>
            `
        )
        .join("");
    }
  }
}

// Fallback to localStorage
function loadFromLocalStorage() {
  // Load profile data
  const profileData = JSON.parse(localStorage.getItem("siteProfile") || "{}");
  if (profileData.fullName) {
    const nameElements = document.querySelectorAll("h1");
    nameElements.forEach((el) => {
      if (el.textContent.includes("Gülçin Selin Uysal")) {
        el.textContent = profileData.fullName;
      }
    });
  }

  // Load contact information
  const contactData = JSON.parse(localStorage.getItem("siteContact") || "{}");
  if (contactData.email) {
    const emailElements = document.querySelectorAll("p");
    emailElements.forEach((el) => {
      if (el.textContent.includes("gulcin.selin.uysal@email.com")) {
        el.textContent = contactData.email;
      }
    });
  }

  // Load about section
  const aboutData = JSON.parse(localStorage.getItem("siteAbout") || "{}");
  if (aboutData.aboutText) {
    const aboutElements = document.querySelectorAll("p");
    aboutElements.forEach((el) => {
      if (el.textContent.includes("Merhaba, ben Gülçin Selin Uysal")) {
        el.textContent = aboutData.aboutText;
      }
    });
  }

  // Load services
  const servicesData = JSON.parse(localStorage.getItem("siteServices") || "[]");
  if (servicesData.length > 0) {
    const servicesContainer = document.querySelector("#hizmetler .grid");
    if (servicesContainer) {
      servicesContainer.innerHTML = servicesData
        .map(
          (service) => `
                <div class="bg-white card-shadow rounded-lg p-8 text-center hover:transform hover:scale-105 transition-all">
                    <div class="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span class="text-2xl">${service.icon}</span>
                    </div>
                    <h3 class="text-xl font-semibold mb-4 text-gray-800">${service.title}</h3>
                    <p class="text-gray-600">${service.description}</p>
                </div>
            `
        )
        .join("");
    }
  }
}
