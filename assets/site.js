(() => {
  const menu = document.querySelector(".menu");
  const navigation = document.querySelector("#navigation");
  function closeMenu() {
    menu?.setAttribute("aria-expanded", "false");
    navigation?.classList.remove("open");
  }
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    if (open) closeMenu();
    else {
      navigation?.classList.add("open");
      menu.setAttribute("aria-expanded", "true");
    }
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if(event.key === "Escape") closeMenu(); });
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
