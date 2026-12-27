const grid = document.querySelector("#worksGrid");
const featured = document.querySelector(".hero");
grid.innerHTML = (featured ? works.slice(0, 2) : works).map((work, index) => `
  <article>
    <div class="cover">
      <span aria-hidden="true">${work.title}</span>
      <img src="${work.backgroundImage}" alt="" loading="lazy">
    </div>
    <small>${work.tech.join(" · ")}${work.tag ? " / " + work.tag : ""}</small>
    <h3>${work.title}</h3>
    <p>${work.description}</p>
    <div class="actions">
      ${work.links.map(link => `<a href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label} ↗</a>`).join("")}
    </div>
  </article>
`).join("");

grid.querySelectorAll("img").forEach(image => {
  image.onerror = () => image.hidden = true;
  if (image.complete && !image.naturalWidth) image.hidden = true;
});
