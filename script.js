const cards = document.querySelectorAll(".member-card");
const spotlightName = document.querySelector("#spotlight-name");
const spotlightTagline = document.querySelector("#spotlight-tagline");
const spotlightDescription = document.querySelector("#spotlight-description");
const year = document.querySelector("#year");

function showMember(card) {
  cards.forEach((memberCard) => memberCard.classList.remove("active"));
  card.classList.add("active");

  spotlightName.textContent = card.dataset.name;
  spotlightTagline.textContent = card.dataset.tagline;
  spotlightDescription.textContent = card.dataset.description;

  document.querySelector(".spotlight").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

cards.forEach((card) => {
  const button = card.querySelector(".spotlight-button");

  button.addEventListener("click", () => showMember(card));

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showMember(card);
    }
  });
});

year.textContent = `© ${new Date().getFullYear()} The Fans`;
