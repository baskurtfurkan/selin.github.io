// Admin Panel System
document.addEventListener("DOMContentLoaded", function () {
  // Check if logged in
  if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "login.html";
    return;
  }

  // Initialize admin panel
  initializeAdminPanel();
  loadSiteData();
});

// Initialize admin panel functionality
function initializeAdminPanel() {
  // Navigation
  const navButtons = document.querySelectorAll(".admin-nav-btn");
  const sections = document.querySelectorAll(".admin-section");

  navButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetSection = this.getAttribute("data-section");

      // Update active button
      navButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Show target section
      sections.forEach((section) => {
        section.classList.add("hidden");
        section.classList.remove("active");
      });

      document.getElementById(targetSection).classList.remove("hidden");
      document.getElementById(targetSection).classList.add("active");
    });
  });

  // Logout functionality
  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUsername");
    window.location.href = "login.html";
  });

  // Form submissions
  setupFormSubmissions();
}

// Load current site data
function loadSiteData() {
  // Load profile data
  const profileData = JSON.parse(localStorage.getItem("siteProfile") || "{}");
  if (profileData.fullName)
    document.getElementById("fullName").value = profileData.fullName;
  if (profileData.title)
    document.getElementById("title").value = profileData.title;
  if (profileData.description)
    document.getElementById("description").value = profileData.description;
  if (profileData.email)
    document.getElementById("email").value = profileData.email;
  if (profileData.phone)
    document.getElementById("phone").value = profileData.phone;
  if (profileData.address)
    document.getElementById("address").value = profileData.address;
  if (profileData.workingHours)
    document.getElementById("workingHours").value = profileData.workingHours;
  if (profileData.education)
    document.getElementById("education").value = profileData.education;

  // Load about data
  const aboutData = JSON.parse(localStorage.getItem("siteAbout") || "{}");
  if (aboutData.aboutText)
    document.getElementById("aboutText").value = aboutData.aboutText;
  if (aboutData.expertise)
    document.getElementById("expertise").value = aboutData.expertise;

  // Load contact data
  const contactData = JSON.parse(localStorage.getItem("siteContact") || "{}");
  if (contactData.email)
    document.getElementById("contactEmail").value = contactData.email;
  if (contactData.phone)
    document.getElementById("contactPhone").value = contactData.phone;
  if (contactData.address)
    document.getElementById("contactAddress").value = contactData.address;
  if (contactData.hours)
    document.getElementById("contactHours").value = contactData.hours;

  // Load services
  loadServices();
}

// Setup form submissions
function setupFormSubmissions() {
  // Profile form
  document
    .getElementById("profileForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const data = {
        fullName: formData.get("fullName"),
        title: formData.get("title"),
        description: formData.get("description"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        workingHours: formData.get("workingHours"),
        education: formData.get("education"),
      };

      localStorage.setItem("siteProfile", JSON.stringify(data));
      // Also save to JSON file (in real app, this would be server-side)
      saveToJSONFile("profile", data);
      showSuccessMessage("Profil bilgileri kaydedildi!");
    });

  // About form
  document.getElementById("aboutForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = {
      aboutText: formData.get("aboutText"),
      expertise: formData.get("expertise"),
    };

    localStorage.setItem("siteAbout", JSON.stringify(data));
    // Also save to JSON file
    saveToJSONFile("about", data);
    showSuccessMessage("Hakkımda bilgileri kaydedildi!");
  });

  // Contact form
  document
    .getElementById("contactForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const data = {
        email: formData.get("contactEmail"),
        phone: formData.get("contactPhone"),
        address: formData.get("contactAddress"),
        hours: formData.get("contactHours"),
      };

      localStorage.setItem("siteContact", JSON.stringify(data));
      // Also save to JSON file
      saveToJSONFile("contact", data);
      showSuccessMessage("İletişim bilgileri kaydedildi!");
    });

  // Password form
  document
    .getElementById("passwordForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const currentPassword = document.getElementById("currentPassword").value;
      const newPassword = document.getElementById("newPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (currentPassword !== "admin123") {
        showErrorMessage("Mevcut şifre hatalı!");
        return;
      }

      if (newPassword !== confirmPassword) {
        showErrorMessage("Yeni şifreler eşleşmiyor!");
        return;
      }

      if (newPassword.length < 6) {
        showErrorMessage("Şifre en az 6 karakter olmalıdır!");
        return;
      }

      // In a real app, this would be sent to server
      localStorage.setItem("adminPassword", newPassword);
      showSuccessMessage("Şifre başarıyla değiştirildi!");
      document.getElementById("passwordForm").reset();
    });

  // Services management
  document
    .getElementById("addServiceBtn")
    .addEventListener("click", function () {
      addNewService();
    });
}

// Load services
function loadServices() {
  const services = JSON.parse(localStorage.getItem("siteServices") || "[]");
  const container = document.getElementById("servicesContainer");

  if (services.length === 0) {
    // Add default services
    const defaultServices = [
      {
        id: 1,
        title: "Bireysel Danışmanlık",
        description:
          "Kişisel sorunlarınızı çözmek ve yaşam kalitenizi artırmak için birebir destek",
        icon: "🧠",
      },
      {
        id: 2,
        title: "Aile Danışmanlığı",
        description:
          "Aile içi iletişimi güçlendirmek ve sorunları çözmek için profesyonel rehberlik",
        icon: "👨‍👩‍👧‍👦",
      },
      {
        id: 3,
        title: "Eğitim Danışmanlığı",
        description:
          "Akademik başarı ve kariyer planlama konularında uzman desteği",
        icon: "📚",
      },
    ];
    localStorage.setItem("siteServices", JSON.stringify(defaultServices));
    renderServices(defaultServices);
  } else {
    renderServices(services);
  }
}

// Render services
function renderServices(services) {
  const container = document.getElementById("servicesContainer");
  container.innerHTML = "";

  services.forEach((service) => {
    const serviceElement = createServiceElement(service);
    container.appendChild(serviceElement);
  });
}

// Create service element
function createServiceElement(service) {
  const div = document.createElement("div");
  div.className = "bg-white p-6 rounded-lg border border-gray-200";
  div.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold">${service.title}</h3>
            <button class="text-red-500 hover:text-red-700" onclick="deleteService(${service.id})">
                🗑️ Sil
            </button>
        </div>
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">İkon</label>
                <input type="text" value="${service.icon}" onchange="updateService(${service.id}, 'icon', this.value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Başlık</label>
                <input type="text" value="${service.title}" onchange="updateService(${service.id}, 'title', this.value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                <textarea onchange="updateService(${service.id}, 'description', this.value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg" rows="3">${service.description}</textarea>
            </div>
        </div>
    `;
  return div;
}

// Add new service
function addNewService() {
  const services = JSON.parse(localStorage.getItem("siteServices") || "[]");
  const newService = {
    id: Date.now(),
    title: "Yeni Hizmet",
    description: "Hizmet açıklaması buraya yazın",
    icon: "📋",
  };

  services.push(newService);
  localStorage.setItem("siteServices", JSON.stringify(services));
  // Also save to JSON file
  saveToJSONFile("services", services);
  renderServices(services);
  showSuccessMessage("Yeni hizmet eklendi!");
}

// Update service
function updateService(id, field, value) {
  const services = JSON.parse(localStorage.getItem("siteServices") || "[]");
  const service = services.find((s) => s.id === id);
  if (service) {
    service[field] = value;
    localStorage.setItem("siteServices", JSON.stringify(services));
    // Also save to JSON file
    saveToJSONFile("services", services);
  }
}

// Delete service
function deleteService(id) {
  if (confirm("Bu hizmeti silmek istediğinizden emin misiniz?")) {
    const services = JSON.parse(localStorage.getItem("siteServices") || "[]");
    const filteredServices = services.filter((s) => s.id !== id);
    localStorage.setItem("siteServices", JSON.stringify(filteredServices));
    // Also save to JSON file
    saveToJSONFile("services", filteredServices);
    renderServices(filteredServices);
    showSuccessMessage("Hizmet silindi!");
  }
}

// Show success message
function showSuccessMessage(message) {
  const successMessage = document.getElementById("successMessage");
  const successText = document.getElementById("successText");
  successText.textContent = message;
  successMessage.classList.remove("hidden");

  setTimeout(() => {
    successMessage.classList.add("hidden");
  }, 3000);
}

// Show error message
function showErrorMessage(message) {
  alert(message); // Simple error display
}

// Update main page function
function updateMainPage() {
  // Open main page in new tab to see changes
  window.open("../index.html", "_blank");
  showSuccessMessage(
    "Ana sayfa yeni sekmede açıldı! Değişiklikleri görebilirsiniz."
  );
}

// Save to JSON file function
function saveToJSONFile(section, data) {
  // In a real application, this would be sent to a server
  // For now, we'll create a downloadable JSON file
  const allData = {
    profile: JSON.parse(localStorage.getItem("siteProfile") || "{}"),
    about: JSON.parse(localStorage.getItem("siteAbout") || "{}"),
    contact: JSON.parse(localStorage.getItem("siteContact") || "{}"),
    services: JSON.parse(localStorage.getItem("siteServices") || "[]"),
  };

  // Update the specific section
  allData[section] = data;

  // Create downloadable file
  const blob = new Blob([JSON.stringify(allData, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "site-data.json";
  a.click();
  URL.revokeObjectURL(url);

  showSuccessMessage(
    "JSON dosyası indirildi! Bu dosyayı data/site-data.json olarak kaydedin."
  );
}
