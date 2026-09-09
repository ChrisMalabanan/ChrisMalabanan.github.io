(function () {
  const roles = ["IT Student", "Aspiring Web Developer", "Aspiring UI/UX Designer"];
  const typingSpan = document.getElementById("typing");
  const skillsGrid = document.getElementById("skillsGrid");
  const certificateGrid = document.getElementById("certificateGrid");
  const modalImg = document.getElementById("modalCertificateImg");

  let roleIndex = 0;
  let charIndex = 0;
  const typingSpeed = 100;
  const eraseSpeed = 50;
  const pauseDelay = 1500;

  function type() {
    if (!typingSpan) return;

    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
      typingSpan.textContent += currentRole[charIndex];
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, pauseDelay);
    }
  }

  function erase() {
    if (!typingSpan) return;

    if (charIndex > 0) {
      typingSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, eraseSpeed);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, typingSpeed);
    }
  }

  function renderSkills() {
    if (!skillsGrid) return;

    skills.forEach((group) => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-lg-4";

      col.innerHTML = `
        <div class="skill-card h-100">
          <h5>${group.category}</h5>
          <ul class="skill-list">
            ${group.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      `;

      skillsGrid.appendChild(col);
    });
  }

  function renderCertificates() {
    if (!certificateGrid) return;

    certificates.forEach((cert) => {
      const card = document.createElement("div");
      card.className = "certificate-card";
      card.setAttribute("data-bs-toggle", "modal");
      card.setAttribute("data-bs-target", "#certificateModal");
      card.addEventListener("click", () => {
        if (modalImg) modalImg.src = cert.src;
      });

      card.innerHTML = `
        <img src="${cert.src}" alt="${cert.label}">
        <div class="overlay">View</div>
        <p>${cert.label}</p>
      `;

      certificateGrid.appendChild(card);
    });
  }

  type();
  renderSkills();
  renderCertificates();
})();
