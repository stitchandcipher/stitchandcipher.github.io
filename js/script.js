/* Purposeful JavaScript enhancements (respond to user actions and make
   visible DOM, text, and attribute updates).
   Enhancement 1: How It Works diagram Cloud vs. Local-First toggle.
   Enhancement 2: Beta form submission confirmation.
   Techniques used: querySelector, addEventListener, named functions,
   classList.toggle (class update), textContent (text update),
   setAttribute (attribute update), hidden (visibility update),
   preventDefault, aria-pressed + role="status" (accessibility state).
   No libraries, no network calls, degrades safely if elements are absent. */

const toggleButton = document.querySelector("#flow-toggle-btn");
const flowContainer = document.querySelector("#data-flow-diagram");
const flowStatus = document.querySelector("#flow-status");

function toggleDataFlowMode() {
  if (!toggleButton || !flowContainer) {
    return;
  }

  const isCloud = flowContainer.classList.toggle("is-cloud-mode");

  if (isCloud) {
    toggleButton.textContent = "Switch to Local-First View";
    toggleButton.setAttribute("aria-pressed", "true");
    if (flowStatus) {
      flowStatus.textContent = "Cloud model view shown.";
    }
  } else {
    toggleButton.textContent = "Switch to Cloud Model View";
    toggleButton.setAttribute("aria-pressed", "false");
    if (flowStatus) {
      flowStatus.textContent = "Local-first view shown.";
    }
  }
}

if (toggleButton) {
  toggleButton.addEventListener("click", toggleDataFlowMode);
}

/* Beta form confirmation: on a valid submit, hide the form and
   show the confirmation paragraph so the visitor knows what
   happens next. No data is sent anywhere (offline demo form). */
const betaForm = document.querySelector(".beta-form");
const betaConfirmation = document.querySelector("#beta-confirmation");

function confirmBetaSignup(event) {
  if (!betaForm || !betaConfirmation) {
    return;
  }

  event.preventDefault();
  betaForm.hidden = true;
  betaConfirmation.hidden = false;
  betaConfirmation.focus && betaConfirmation.focus();
}

if (betaForm && betaConfirmation) {
  betaForm.addEventListener("submit", confirmBetaSignup);
}
