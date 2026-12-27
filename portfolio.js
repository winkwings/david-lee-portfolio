const gallery = document.getElementById("gallery"),
  detail = document.getElementById("detail");
const images = "assets/images/";
const post = document.getElementById("post");
function el(tag, cls, txt) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt !== undefined) n.textContent = txt;
  return n;
}
const filters = document.querySelectorAll(".filter");
const categories = new Map();
for (const filter of filters) {
  const group = filter.dataset.filter;
  if (group === "all") continue;
  categories.set(group, filter.textContent.trim());
  filter.hidden = !projects.some((project) => project.group === group);
}
projects.forEach((p) => {
  const b = el("button", "project");
  b.type = "button";
  b.dataset.group = p.group;
  b.setAttribute("aria-label", "View " + p.title);
  const cover = el("span", "project-cover");
  cover.style.setProperty("--fallback", "var(--surface)");
  const im = el("img");
  im.src = images + p.image;
  im.alt = "";
  im.loading = p === projects[0] ? "eager" : "lazy";
  im.addEventListener("error", () => im.remove());
  cover.append(im);
  const copy = el("span", "project-copy");
  const k = el("span", "kicker", categories.get(p.group));
  const title = el("h3", "", p.title),
    desc = el("p", "", p.excerpt);
  const cta = el("span", "view");
  cta.append(
    el("span", "circle-arrow", "↗"),
    el("span", "", "Explore project"),
  );
  copy.append(k, title, desc, cta);
  b.append(cover, copy);
  b.addEventListener("click", () => openProject(p));
  gallery.append(b);
});
function paragraph(label, value) {
  const line = el("p");
  line.append(el("strong", "", label + ": "), value);
  post.append(line);
}
function openProject(p) {
  document.getElementById("detail-image").src = images + p.image;
  document.getElementById("detail-meta").textContent = categories.get(p.group);
  document.getElementById("detail-title").textContent = p.title;
  post.replaceChildren();
  paragraph("Role", p.role);
  paragraph("Tools", p.tools);
  paragraph("What I did", p.description);
  for (const section of p.sections) {
    post.append(el("h3", "", section.heading));
    if (section.mux) {
      const frame = el("iframe");
      frame.title = p.title + " — " + section.heading;
      frame.src = "https://player.mux.com/" + section.mux;
      frame.style.aspectRatio = section.ratio || "16/9";
      frame.allow =
        "accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture";
      frame.allowFullscreen = true;
      post.append(frame);
    }
    if (section.credit) paragraph("Video", section.credit);
    for (const track of section.tracks || []) {
      if (track.title !== section.heading)
        post.append(el("h4", "", track.title));
      if (track.image) {
        const image = el("img");
        image.src = images + track.image;
        image.alt = "";
        post.append(image);
      }
      const audio = el("audio");
      audio.controls = true;
      audio.preload = "none";
      audio.src = track.audio;
      audio.setAttribute("aria-label", track.title);
      post.append(audio);
    }
  }
  detail.showModal();
  detail.scrollTop = 0;
}
detail.addEventListener("close", () => {
  post.querySelectorAll("audio").forEach((a) => a.pause());
  post.replaceChildren();
});
detail.querySelector(".close").addEventListener("click", () => detail.close());
detail.addEventListener("click", (e) => {
  if (e.target === detail) detail.close();
});
filters.forEach((f) =>
  f.addEventListener("click", () => {
    const selected = f.dataset.filter;
    filters.forEach((x) => x.setAttribute("aria-pressed", String(x === f)));
    document
      .querySelectorAll(".project")
      .forEach(
        (c) => (c.hidden = selected !== "all" && c.dataset.group !== selected),
      );
  }),
);
const menu = document.querySelector(".menu"),
  nav = document.querySelector(".nav");
menu.addEventListener("click", () => {
  const show = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", show);
  menu.setAttribute(
    "aria-label",
    show ? "Close navigation" : "Open navigation",
  );
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }),
);
const hero = document.getElementById("hero"),
  motion = document.getElementById("motion");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  motion.hidden = true;
}
motion.addEventListener("click", () => {
  let paused = hero.classList.toggle("paused");
  motion.setAttribute("aria-pressed", paused);
  motion.textContent = paused ? "▶ Resume motion" : "Ⅱ Pause motion";
});
document.getElementById("year").textContent = new Date().getFullYear();
