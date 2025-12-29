const shareBtn = document.getElementById("shareBtn");
const sharePopup = document.getElementById("sharePopup");
const author = document.querySelector(".author");

shareBtn.addEventListener("click", function (e) {
  e.stopPropagation();

  sharePopup.classList.toggle("active");
  shareBtn.classList.toggle("active");

  // Mobile behavior
  if (window.innerWidth <= 768) {
    author.classList.toggle("hide");
  }
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".share-wrapper")) {
    sharePopup.classList.remove("active");
    shareBtn.classList.remove("active");
    author.classList.remove("hide");
  }
});
