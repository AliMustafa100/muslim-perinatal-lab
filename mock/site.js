const menu = document.querySelector(".menu-toggle"),
  nav = document.querySelector("#primary-nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);
const form = document.querySelector("#contact-form");
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`;
    location.href =
      "mailto:nia2113@tc.columbia.edu?subject=" +
      encodeURIComponent("Muslim Perinatal Lab inquiry") +
      "&body=" +
      encodeURIComponent(body);
  });
