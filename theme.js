const themeToggle = document.querySelector(".theme-toggle");
const fontToggle = document.querySelector(".font-toggle");
const labToggle = document.querySelector(".lab-toggle");
const controlsMenuToggle = document.querySelector(".controls-menu-toggle");
const header = document.querySelector(".shared");
let savedTheme;
let savedFont;
let savedLabBackground;

try {
    savedTheme = localStorage.getItem("color-theme");
    savedFont = localStorage.getItem("readable-font");
    savedLabBackground = localStorage.getItem("lab-background");
} catch (error) {
    console.error("Unable to read saved display preferences.", error);
}

if (savedTheme === "night") {
    document.documentElement.dataset.theme = "night";
}

if (savedFont === "on") {
    document.documentElement.dataset.font = "readable";
}

if (savedLabBackground === "lab6") {
    document.documentElement.dataset.background = "lab6";
}

function updateThemeToggle() {
    const isNightMode = document.documentElement.dataset.theme === "night";
    const label = isNightMode ? "Switch to day mode" : "Switch to night mode";
    themeToggle.querySelector(".theme-icon").textContent = isNightMode ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    themeToggle.setAttribute("aria-pressed", String(isNightMode));
}

function saveTheme(theme) {
    try {
        localStorage.setItem("color-theme", theme);
    } catch (error) {
        console.error("Unable to save the colour theme.", error);
    }
}

function updateFontToggle() {
    const isReadableFont = document.documentElement.dataset.font === "readable";
    const label = `Turn readable font ${isReadableFont ? "off" : "on"}`;
    fontToggle.setAttribute("aria-label", label);
    fontToggle.title = label;
    fontToggle.setAttribute("aria-pressed", String(isReadableFont));
}

function saveFontPreference(isReadableFont) {
    try {
        localStorage.setItem("readable-font", isReadableFont ? "on" : "off");
    } catch (error) {
        console.error("Unable to save the readable font preference.", error);
    }
}

function updateLabToggle() {
    const isLabBackground = document.documentElement.dataset.background === "lab6";
    const label = isLabBackground ? "Switch to default background" : "Switch to Lab 6 background";
    labToggle.setAttribute("aria-label", label);
    labToggle.title = label;
    labToggle.setAttribute("aria-pressed", String(isLabBackground));
}

updateThemeToggle();
updateFontToggle();
updateLabToggle();

themeToggle.addEventListener("click", () => {
    const isNightMode = document.documentElement.dataset.theme !== "night";

    if (isNightMode) {
        document.documentElement.dataset.theme = "night";
    } else {
        delete document.documentElement.dataset.theme;
    }

    updateThemeToggle();
    saveTheme(isNightMode ? "night" : "day");
});

fontToggle.addEventListener("click", () => {
    const isReadableFont = document.documentElement.dataset.font !== "readable";

    if (isReadableFont) {
        document.documentElement.dataset.font = "readable";
    } else {
        delete document.documentElement.dataset.font;
    }

    updateFontToggle();
    saveFontPreference(isReadableFont);
});

labToggle.addEventListener("click", () => {
    const isLabBackground = document.documentElement.dataset.background !== "lab6";

    if (isLabBackground) {
        document.documentElement.dataset.background = "lab6";
    } else {
        delete document.documentElement.dataset.background;
    }

    updateLabToggle();

    try {
        localStorage.setItem("lab-background", isLabBackground ? "lab6" : "default");
    } catch (error) {
        console.error("Unable to save the background preference.", error);
    }
});

controlsMenuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("controls-open");
    const label = isOpen ? "Hide display options" : "Show display options";
    controlsMenuToggle.setAttribute("aria-expanded", String(isOpen));
    controlsMenuToggle.setAttribute("aria-label", label);
    controlsMenuToggle.title = label;
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.noValidate = true;
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const errorElements = contactForm.querySelectorAll(".error-message");
        errorElements.forEach((element) => {
            element.textContent = "";
            element.style.display = "none";
        });

        const firstname = document.getElementById("firstname").value.trim();
        const lastname = document.getElementById("lastname").value.trim();
        const email = document.getElementById("email").value.trim();
        const reason = document.getElementById("reason-inquiry").value;
        const message = document.getElementById("message").value.trim();
        let isValid = true;

        if (firstname === "") {
            document.getElementById("firstnameError").textContent = "First name is required.";
            document.getElementById("firstnameError").style.display = "block";
            isValid = false;
        }

        if (lastname === "") {
            document.getElementById("lastnameError").textContent = "Last name is required.";
            document.getElementById("lastnameError").style.display = "block";
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "" || !emailRegex.test(email)) {
            document.getElementById("emailError").textContent = "Please enter a valid email address.";
            document.getElementById("emailError").style.display = "block";
            isValid = false;
        }

        if (reason === "") {
            document.getElementById("reasonError").textContent = "Please select a reason for your inquiry.";
            document.getElementById("reasonError").style.display = "block";
            isValid = false;
        }

        if (message === "") {
            document.getElementById("messageError").textContent = "Message is required.";
            document.getElementById("messageError").style.display = "block";
            isValid = false;
        }

        if (isValid) {
            contactForm.hidden = true;
            document.getElementById("formSuccess").hidden = false;
        }
    });
}