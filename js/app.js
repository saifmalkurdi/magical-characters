"use strict";

const characterList = document.getElementById("character-list");
const houseSelect = document.getElementById("house-select");
const loadMoreBtn = document.getElementById("load-more");

let allCharacters = [];
let displayedCount = 0;
const CHUNK_SIZE = 16; // constant Variable

//  Function to fetch the characters
function fetchCharacters() {
  fetch("https://hp-api.onrender.com/api/characters")
    .then((res) => res.json())
    .then((characters) => {
      allCharacters = characters; // store all character in an array
      displayedCount = 0;
      characterList.innerHTML = "";
      loadMoreCharacters();
    })
    .catch((err) => console.log("Error fetching data ", err));
}

//  Function to load more characters
function loadMoreCharacters() {
  const house = houseSelect.value;
  let listToDisplay = allCharacters;

  if (house !== "all") {
    listToDisplay = allCharacters.filter(
      (char) => char.house?.toLowerCase() === house.toLowerCase()
    );
  }

  const nextChunk = listToDisplay.slice(
    displayedCount,
    displayedCount + CHUNK_SIZE
  );

  displayCharacters(nextChunk, true);

  displayedCount += CHUNK_SIZE;

  if (displayedCount >= listToDisplay.length) {
    loadMoreBtn.style.display = "none"; // hide button if no more characters
  } else {
    loadMoreBtn.style.display = "block";
  }
}

function displayCharacters(characters, append = false) {
  if (!append) characterList.innerHTML = ""; // Clearing the list

  // const charArray = characters.slice(0, 16);

  // loop over the array and filter the first 16
  characters.forEach((char) => {
    // create a li element
    const li = document.createElement("li");

    //  add a class
    li.className = "card";

    //  An ES6 template literal to check if the image exists
    const image = char.image ? char.image : "./images/not-found.png";

    li.innerHTML = `
      <img class="card__img" src="${image}" alt="${char.name}" />
      <div class="card__body">
        <h3 class="card__title">${char.name}</h3>
        <p class="card__meta"><strong>House:</strong> ${
          char.house || "Unknown"
        }</p>
        <p class="card__meta"><strong>Date of Birth:</strong> ${
          char.dateOfBirth || "Unknown"
        }</p>
      </div>
    `;

    characterList.appendChild(li);
  });
}

//  Function for filter the characters
function filterCharacters() {
  displayedCount = 0;
  characterList.innerHTML = "";
  loadMoreCharacters();
}

// Handling the filter
houseSelect.addEventListener("change", filterCharacters);
loadMoreBtn.addEventListener("click", loadMoreCharacters);

fetchCharacters();
