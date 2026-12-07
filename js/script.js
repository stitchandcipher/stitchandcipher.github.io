/* CIS 135 Final Project - External Deferred Script
   Enhances the How It Works diagram with a Cloud vs. Local-First toggle.
   Uses querySelector, addEventListener, a named function, and a class update. */

const toggleButton = document.querySelector("#flow-toggle-btn");
const flowContainer = document.querySelector("#data-flow-diagram");

function toggleDataFlowMode() {
  if (!toggleButton || !flowContainer) {
    return;
  }

  const isCloud = flowContainer.classList.toggle("is-cloud-mode");

  if (isCloud) {
    toggleButton.textContent = "Switch to Local-First View";
    toggleButton.setAttribute("aria-pressed", "true");
  } else {
    toggleButton.textContent = "Switch to Cloud Model View";
    toggleButton.setAttribute("aria-pressed", "false");
  }
}

if (toggleButton) {
  toggleButton.addEventListener("click", toggleDataFlowMode);
}
