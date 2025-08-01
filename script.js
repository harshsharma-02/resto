function sendMail() {
  let parms = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value,
  };

  emailjs.send("service_drbh15l", "template_xd05hfd", parms).then(alert("Email has been sent!"));
}

// Dark Mode Toggle
class DarkModeToggle {
  constructor() {
    this.isDarkMode = false;
    this.init();
  }

  init() {
    this.createToggleButton();
    this.loadSavedPreference();
    this.applyTheme();
  }

  // Create toggle button
  createToggleButton() {
    const toggleButton = document.createElement("button");
    toggleButton.id = "dark-mode-toggle";
    toggleButton.className = "dark-mode-toggle";
    toggleButton.innerHTML = `
            <svg class="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <svg class="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
        `;

    toggleButton.addEventListener("click", () => {
      this.toggleDarkMode();
    });

    // Add button to navbar
    const navbar = document.getElementById("navbar");
    if (navbar) {
      navbar.appendChild(toggleButton);
    }
  }

  // Toggle dark mode
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    this.savePreference();
    this.applyTheme();
    this.updateToggleButton();
  }

  // Apply theme
  applyTheme() {
    const root = document.documentElement;

    if (this.isDarkMode) {
      root.classList.add("dark-mode");
      document.body.classList.add("dark-mode");
    } else {
      root.classList.remove("dark-mode");
      document.body.classList.remove("dark-mode");
    }
  }

  // Update toggle button appearance
  updateToggleButton() {
    const toggle = document.getElementById("dark-mode-toggle");
    if (toggle) {
      toggle.classList.toggle("active", this.isDarkMode);
    }
  }

  // Save preference
  savePreference() {
    localStorage.setItem("darkMode", this.isDarkMode ? "dark" : "light");
  }

  // Load saved preference
  loadSavedPreference() {
    const saved = localStorage.getItem("darkMode");
    if (saved) {
      this.isDarkMode = saved === "dark";
    }
  }
}

// Initialize dark mode toggle when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  new DarkModeToggle();
});
