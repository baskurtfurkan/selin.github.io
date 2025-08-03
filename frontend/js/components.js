// Component loader
document.addEventListener("DOMContentLoaded", function () {
  // Load all components
  loadComponent("header", "components/header.html");
  loadComponent("navigation", "components/navigation.html");
  loadComponent("about", "components/about.html");
  loadComponent("services", "components/services.html");
  loadComponent("contact", "components/contact.html");
  loadComponent("footer", "components/footer.html");
});

// Function to load components
async function loadComponent(elementId, componentPath) {
  try {
    const response = await fetch(componentPath);
    const html = await response.text();
    document.getElementById(elementId).innerHTML = html;
  } catch (error) {
    console.error(`Error loading component ${componentPath}:`, error);
    // Fallback content if component fails to load
    document.getElementById(
      elementId
    ).innerHTML = `<p>Component yüklenemedi: ${componentPath}</p>`;
  }
}
