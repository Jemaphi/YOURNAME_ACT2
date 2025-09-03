// Show larger image in modal
function showImageModal(imgSrc) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  modal.style.display = "block";
  modalImg.src = imgSrc;
}

// Show reservation modal
function reserveMovie(title, available, description) {
  const modal = document.getElementById("reserveModal");
  document.getElementById("reserveTitle").innerText = title;
  document.getElementById("reserveDesc").innerText = description;
  document.getElementById("reserveAvailability").innerText =
    "Available Copies: " + available;
  modal.style.display = "block";
}

// Close modal
function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}