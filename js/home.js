document.querySelector("#skillsGrid").innerHTML = skills.map(skill => `
  <div class="skill"><b>${skill.category}</b>
    <div class="actions">${skill.items.map(item => `<span>${item}</span>`).join("")}</div>
  </div>`).join("");

const preview = document.querySelector("#preview");
const frame = preview.querySelector("iframe");
const photo = preview.querySelector("img");
function showDocument(cert) {
  frame.hidden = !!cert;
  photo.hidden = !cert;
  preview.querySelectorAll("a").forEach(a => a.hidden = !!cert);
  if (cert) {
    photo.src = cert.src;
    photo.alt = cert.label;
  } else {
    frame.src = preview.querySelector("a").href;
  }
  preview.showModal();
}
preview.querySelector("button").onclick = () => preview.close();
preview.onclose = () => frame.removeAttribute("src");
document.querySelector("#cv").onclick = () => showDocument();
certificates.forEach(cert => {
  const button = document.createElement("button");
  button.innerHTML = `<img src="${cert.src}" alt="">${cert.label}<span>↗</span>`;
  button.onclick = () => showDocument(cert);
  document.querySelector("#certs").append(button);
});
