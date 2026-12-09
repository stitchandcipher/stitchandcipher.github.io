/* Purposeful JavaScript enhancement (responds to a user action and makes
   visible DOM, text, and attribute updates).
   Enhances the How It Works diagram with a Cloud vs. Local-First toggle.
   Techniques used: querySelector, addEventListener, a named function,
   classList.toggle (class update), textContent (text update),
   setAttribute aria-pressed (attribute update + accessibility state).
   No libraries, no network calls, degrades safely if elements are absent. */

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
