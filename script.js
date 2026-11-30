/**
 * Jonathan & Mitzi — Save the Date
 * Paste your published Google Form link below (replace the placeholder string).
 */
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScWUZ-7UHTVyc8oUFEb7z3a-vq-b7UIpyDM4RbtQgD7vB_ELA/viewform";

// Target wedding date: September 3, 2027 (Phoenix, AZ — MST, UTC-7)
const WEDDING_DATE_MS = new Date("2027-09-03T16:00:00-07:00").getTime();

const coverView = document.getElementById("cover-view");
const invitationView = document.getElementById("invitation-view");
const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const goBackBtn = document.getElementById("go-back-btn");
const shareAddressBtn = document.getElementById("share-address-btn");
const modal = document.getElementById("form-notice-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

function showInvitation(updateHash = true) {
  coverView.classList.remove("is-active");
  coverView.setAttribute("aria-hidden", "true");

  invitationView.classList.add("is-active");
  invitationView.setAttribute("aria-hidden", "false");

  window.scrollTo({ top: 0, behavior: "instant" });
  if (updateHash && window.location.hash !== "#invitation") {
    history.pushState(null, "", "#invitation");
  }
}

function showCover(updateHash = true) {
  invitationView.classList.remove("is-active");
  invitationView.setAttribute("aria-hidden", "true");

  coverView.classList.add("is-active");
  coverView.setAttribute("aria-hidden", "false");

  window.scrollTo({ top: 0, behavior: "instant" });
  if (updateHash && window.location.hash) {
    history.pushState(null, "", window.location.pathname);
  }
}

function syncViewFromHash() {
  const hash = window.location.hash.toLowerCase();
  if (hash === "#invitation" || hash === "#page-2") {
    showInvitation(false);
  } else {
    showCover(false);
  }
}

openEnvelopeBtn.addEventListener("click", () => showInvitation(true));
goBackBtn.addEventListener("click", () => showCover(true));
window.addEventListener("hashchange", syncViewFromHash);

// Configure direct Google Form link
const isFormConfigured =
  GOOGLE_FORM_URL.startsWith("https://") &&
  !GOOGLE_FORM_URL.includes("PASTE_YOUR_GOOGLE_FORM_URL_HERE");

if (isFormConfigured) {
  shareAddressBtn.href = GOOGLE_FORM_URL;
} else {
  shareAddressBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.hidden = false;
  });
}

closeModalBtn.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});

// Live Countdown
function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, WEDDING_DATE_MS - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days);
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

syncViewFromHash();
updateCountdown();
setInterval(updateCountdown, 1000);
