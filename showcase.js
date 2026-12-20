const gallerySwitch = document.querySelector("[data-gallery-switch]");

if (gallerySwitch) {
  const buttons = gallerySwitch.querySelectorAll("button[data-device]");
  const galleries = document.querySelectorAll("[data-gallery]");

  function selectDevice(device) {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.device === device));
    }
    for (const gallery of galleries) {
      gallery.hidden = gallery.dataset.gallery !== device;
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => selectDevice(button.dataset.device));
  }
  selectDevice("phone");
  gallerySwitch.hidden = false;
}
