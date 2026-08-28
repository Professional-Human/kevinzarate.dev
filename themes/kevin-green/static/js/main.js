/**
 * =============== SHOW MENU ===============
 *
 * @format
 */

const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*=============== MENU SHOW ===============*/
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*=============== MENU HIDDEN ===============*/
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll(".nav__link");

const linkAction = () => {
  const navMenu = document.getElementById("nav-menu");
  // remove click from nav links
  navMenu.classList.remove("show-menu");
};

navLink.forEach((n) => n.addEventListener("click", linkAction));

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () => {
  const header = document.getElementById("header");
  this.scrollY >= 50
    ? header.classList.add("shadow-header")
    : header.classList.remove("shadow-header");
};

window.addEventListener("scroll", shadowHeader);

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const scrollUp = document.getElementById("scroll-up");
  this.scrollY >= 350
    ? scrollUp.classList.add("show-scroll")
    : scrollUp.classList.remove("show-scroll");
};

window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById("theme-button");
const themes = ["dark-theme", "light-theme", "blue-theme", "green-theme"];
const icons = ["ri-sun-line", "ri-drop-line", "ri-leaf-line", "ri-moon-line"];

const selectedTheme = localStorage.getItem("selected-theme") || themes[0];
const selectedIcon = localStorage.getItem("selected-icon") || icons[0];

const getCurrentTheme = () => {
  const currentThemeIndex = themes.findIndex((theme) =>
    document.body.classList.contains(theme)
  );
  return themes[currentThemeIndex];
};

const getCurrentIcon = () => {
  const currentIconIndex = icons.findIndex((icon) =>
    themeButton.classList.contains(icon)
  );
  return icons[currentIconIndex];
};

if (selectedTheme) {
  document.body.classList.add(selectedTheme);
  themeButton.classList.add(selectedIcon);
}

themeButton.addEventListener("click", () => {
  const currentThemeIndex = themes.findIndex((theme) =>
    document.body.classList.contains(theme)
  );
  const nextThemeIndex = (currentThemeIndex + 1) % themes.length;

  document.body.classList.remove(...themes);
  themeButton.classList.remove(...icons);

  document.body.classList.add(themes[nextThemeIndex]);
  themeButton.classList.add(icons[nextThemeIndex]);

  localStorage.setItem("selected-theme", themes[nextThemeIndex]);
  localStorage.setItem("selected-icon", icons[nextThemeIndex]);
});

/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById("contact__form"),
  contactMessage = document.getElementById("contact-message");

const sendEmail = (e) => {
  e.preventDefault();

  // service ID - templateID - Form - Publickey
  emailjs
    .sendForm(
      "service_terypis",
      "template_bswxued",
      "#contact__form",
      "OD_nSg4Xujt76zTHE"
    )
    .then(
      () => {
        // Show sent message
        contactMessage.textContent = "Message sent successfully!";

        // Remove message after 5 seconds
        setTimeout(() => {
          contactMessage.textContent = "";
        }, 3500);

        // Clear inputs
        contactForm.reset();
      },
      () => {
        // Show error
        contactMessage.textContent = "Message not sent (Service error)";
      }
    );
};

contactForm.addEventListener("submit", sendEmail);
