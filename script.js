const modal = document.getElementById("modal");
const abrirBtn = document.getElementById("abrirBtn");
const fecharBtn = document.getElementById("fecharBtn");

abrirBtn.onclick = () => {
  modal.style.display = "flex";
};

fecharBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};