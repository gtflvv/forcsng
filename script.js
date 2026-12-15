const heartButton = document.getElementById("heartButton");

if (heartButton) {
  heartButton.addEventListener("click", () => {
    const isActive = heartButton.classList.toggle("active");

    heartButton.setAttribute("aria-pressed", String(isActive));

    heartButton.innerHTML = isActive
      ? '<i class="fa-solid fa-heart"></i>'
      : '<i class="fa-regular fa-heart"></i>';
  });
}
