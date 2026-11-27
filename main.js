/* =========================================================
   CAMPUS TADKA — shared page behaviour
   ========================================================= */

const USER_KEY = "campusTadkaUser";

function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function logUserOut() {
  const user = getUser();
  if (user && typeof recordStudentLogout === "function") recordStudentLogout(user);
  localStorage.removeItem(USER_KEY);
  window.location.href = "index.html";
}

// Updates the nav's login/logout pill on every page that has #navLogin
function renderNavAuth() {
  const link = document.getElementById("navLogin");
  if (!link) return;
  const user = getUser();
  if (user && user.name) {
    const firstName = user.name.trim().split(" ")[0];
    link.textContent = "👋 " + firstName + " · Logout";
    link.href = "#";
    link.onclick = (e) => {
      e.preventDefault();
      logUserOut();
    };
  } else {
    link.textContent = "👤 Login";
    link.href = "login.html";
    link.onclick = null;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Duplicate the ticker content once so the CSS marquee loops seamlessly
  const track = document.querySelector(".ticker__track");
  if (track && !track.dataset.doubled) {
    track.innerHTML += track.innerHTML;
    track.dataset.doubled = "true";
  }

  renderNavAuth();

  // Heartbeat so the admin dashboard can show which students are online
  const student = getUser();
  if (student && typeof touchStudent === "function") {
    touchStudent(student);
    setInterval(() => {
      const current = getUser();
      if (current) touchStudent(current);
    }, 60000);
  }
});
