/* ==========================================================
   Near & Dear — main.js
   Built with JavaScript basics:
   variables, arrays, objects, loops and if/else logic.
   ========================================================== */

/* ---------- 1. Shared variables ---------- */

const OWNER_PHONE = "2348123089889";

// Each profile is an object inside an array.
const profiles = [
  {
    name: "Adeola",
    age: 27,
    area: "Akute",
    initials: "AO",
    color: "rose",
    bio: "Loves trying new food spots, quiet movie nights and long walks.",
    interests: ["Food", "Movies", "Long walks"]
  },
  {
    name: "Tunde",
    age: 31,
    area: "Berger",
    initials: "TK",
    color: "terracotta",
    bio: "Weekend footballer, suya enthusiast and small-business owner.",
    interests: ["Football", "Suya", "Business"]
  },
  {
    name: "Blessing",
    age: 24,
    area: "Ajuwon",
    initials: "BM",
    color: "plum",
    bio: "Bookshops, Afrobeats and conversations that run past midnight.",
    interests: ["Books", "Afrobeats", "Good talk"]
  },
  {
    name: "Halima",
    age: 26,
    area: "Alagbole",
    initials: "HA",
    color: "rose",
    bio: "Cooks for fun, plans small trips and listens to too many podcasts.",
    interests: ["Cooking", "Travel", "Podcasts"]
  },
  {
    name: "Emeka",
    age: 30,
    area: "Akute",
    initials: "EU",
    color: "terracotta",
    bio: "Gym in the morning, football at weekends, building something small.",
    interests: ["Gym", "Football", "Startups"]
  },
  {
    name: "Feyi",
    age: 28,
    area: "Berger",
    initials: "FO",
    color: "plum",
    bio: "Live music, art galleries and finding the best food in town.",
    interests: ["Music", "Art", "Food"]
  }
];

// The filter options shown above the profile grid.
const areas = ["All", "Alagbole", "Berger", "Akute", "Ajuwon"];

// The little map pin icon used inside each card.
const pinIcon =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
  'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />' +
  '<circle cx="12" cy="10" r="2.5" />' +
  "</svg>";

/* ---------- 2. Mobile menu ---------- */

const navToggle = document.querySelector("#nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");

function closeMenu() {
  if (navToggle && navToggle.checked) {
    navToggle.checked = false;
    navToggle.setAttribute("aria-expanded", "false");
  }
}

if (navToggle) {
  // Keep the screen-reader state in sync with the checkbox.
  navToggle.addEventListener("change", function () {
    navToggle.setAttribute("aria-expanded", String(navToggle.checked));
  });

  // A loop: every menu link closes the menu after it is tapped.
  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Escape closes the menu.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Going back to desktop width should close the mobile menu too.
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

/* ---------- 3. Sample profiles and area filters ---------- */

const filterBar = document.querySelector("#profile-filters");
const profileGrid = document.querySelector("#profile-grid");
const profileCount = document.querySelector("#profile-count");
const profileEmpty = document.querySelector("#profile-empty");

let activeArea = "All"; // This variable remembers the current filter.

// Build one card's HTML from one profile object.
function profileCardTemplate(profile) {
  // Loop through the interests array to make the small tags.
  const tagItems = profile.interests
    .map(function (interest) {
      return "<li>" + interest + "</li>";
    })
    .join("");

  return (
    '<article class="profile-card">' +
      '<div class="profile-top">' +
        '<span class="avatar avatar--' + profile.color + ' avatar--lg">' +
          profile.initials +
        "</span>" +
        '<div class="profile-id">' +
          "<h3>" + profile.name + ", " + profile.age + "</h3>" +
          '<p class="meta">' + pinIcon + profile.area + "</p>" +
        "</div>" +
        '<span class="sample-tag">Sample</span>' +
      "</div>" +
      '<p class="profile-bio">“' + profile.bio + '”</p>' +
      '<ul class="tag-list">' + tagItems + "</ul>" +
      '<p class="profile-status"><span class="status-dot"></span> Awaiting review</p>' +
    "</article>"
  );
}

// Draw the cards that match the active area.
function renderProfiles() {
  // Logic: "All" shows everything, otherwise match the area.
  const matches = profiles.filter(function (profile) {
    return activeArea === "All" || profile.area === activeArea;
  });

  profileGrid.innerHTML = "";

  // Loop over every matching profile and add its card.
  matches.forEach(function (profile, index) {
    profileGrid.insertAdjacentHTML("beforeend", profileCardTemplate(profile));

    const card = profileGrid.lastElementChild;
    card.style.animationDelay = index * 45 + "ms";
  });

  // Update the small count line and the empty state.
  profileCount.textContent =
    "Showing " + matches.length + " sample profile" +
    (matches.length === 1 ? "" : "s") +
    (activeArea === "All" ? " from all four areas." : " in " + activeArea + ".");

  profileEmpty.hidden = matches.length > 0;
}

// Keep the buttons' active styling and aria-pressed state together.
function updateFilterButtons() {
  const buttons = filterBar.querySelectorAll(".filter-btn");

  buttons.forEach(function (button) {
    const isActive = button.dataset.area === activeArea;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

// Create the filter buttons from the areas array.
if (filterBar && profileGrid) {
  areas.forEach(function (area) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.dataset.area = area;
    button.textContent = area === "All" ? "All areas" : area;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", function () {
      activeArea = area;
      updateFilterButtons();
      renderProfiles();
    });

    filterBar.appendChild(button);
  });

  updateFilterButtons();
  renderProfiles();
}

/* ---------- 4. One open FAQ at a time ---------- */

const faqItems = document.querySelectorAll(".faq-list details");

faqItems.forEach(function (item) {
  item.addEventListener("toggle", function () {
    if (!item.open) {
      return;
    }

    // Loop through the others and close any that are open.
    faqItems.forEach(function (otherItem) {
      if (otherItem !== item && otherItem.open) {
        otherItem.open = false;
      }
    });
  });
});

/* ---------- 5. Time-based greeting + footer year ---------- */

const greetingElement = document.querySelector("#request-greeting");

if (greetingElement) {
  const hour = new Date().getHours(); // 0–23
  let greeting = "Hello";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 17) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  greetingElement.textContent = greeting + " — let's find someone close by.";
}

const yearElement = document.querySelector("#footer-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------- 6. Request form → WhatsApp ---------- */

const requestForm = document.querySelector("#request-form");
const formStatus = document.querySelector("#form-status");

function showFormStatus(message, isError) {
  if (!formStatus) {
    return;
  }

  formStatus.hidden = false;
  formStatus.textContent = message;
  formStatus.classList.toggle("form-status--error", isError);
}

if (requestForm) {
  requestForm.addEventListener("submit", function (event) {
    // Stop the old email-app behaviour so we can build a WhatsApp message.
    event.preventDefault();

    // Native validation still runs first; this is a safety check.
    if (!requestForm.checkValidity()) {
      requestForm.reportValidity();
      return;
    }

    const firstName = document.querySelector("#first-name").value.trim();
    const age = Number(document.querySelector("#age").value);
    const area = document.querySelector("#area").value;
    const lookingFor = document.querySelector("#looking-for").value;
    const aboutMe = document.querySelector("#about-me").value.trim();

    if (age < 18) {
      showFormStatus("You need to be 18 or older to request an introduction.", true);
      return;
    }

    // Collect the fields into one request object.
    const request = {
      name: firstName,
      age: age,
      area: area,
      lookingFor: lookingFor,
      note: aboutMe
    };

    // Build the message line by line, then join it into one string.
    const lines = [
      "Hi Jubril, I'd like an introduction.",
      "My name is " + request.name + ".",
      "I'm " + request.age + " and I'm in " + request.area + ".",
      "I'm interested in " + request.lookingFor + "."
    ];

    if (request.note) {
      lines.push("About me: " + request.note);
    }

    const message = lines.join(" ");
    const whatsappUrl =
      "https://wa.me/" + OWNER_PHONE + "?text=" + encodeURIComponent(message);

    window.open(whatsappUrl, "_blank", "noopener");

    showFormStatus(
      "Opening WhatsApp with your details filled in. Review the message, then press send.",
      false
    );

    requestForm.reset();
  });
}
