(function () {
  const worksGrid = document.getElementById("worksGrid");
  if (!worksGrid) return;

  works.forEach((work) => {
    const col = document.createElement("div");
    col.className = "col";

    const tagHtml = work.tag ? `<span class="work-tag">${work.tag}</span>` : "";
    const techHtml = work.tech
      .map((item) => `<span class="tech-badge">${item}</span>`)
      .join("");

    col.innerHTML = `
      <article class="work-card rounded-4 shadow-sm overflow-hidden position-relative" style="background-image: url('${work.backgroundImage}')">
        <div class="work-card-overlay">
          <div class="work-card-header">
            <h3 class="work-card-title">${work.title}</h3>
            ${tagHtml}
          </div>
          <div class="work-card-body">
            <div class="tech-stack mb-3">${techHtml}</div>
            <p class="work-card-desc">${work.description}</p>
            <div class="work-card-links">
              ${work.links
                .map(
                  (link) =>
                    `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm me-2">${link.label}</a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </article>
    `;

    worksGrid.appendChild(col);
  });
})();
