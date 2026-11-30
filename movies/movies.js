//Allison Hanna object movie gallery
//https://allisonjccc.github.io/WEB114/movies/movies.html

"use strict"

const movies = [
  {
    src: "dark.webp",
    alt: "A superhero saving the world",
    title: "Dark Knight"
  },
  {
    src: "martian.webp",
    alt: "Mark Watney on Mars trying to survive",
    title: "The Martian"
  },
  {
    src: "project.webp",
    alt: "A journey through space",
    title: "Project Hail Mary"
  }
];



/* COMMON CHALLENGES:
- Missing commas
- Confusing [] vs {}

Extension:
- Add a 4th movie to the array
*/

// STATE (TRACK POSITION)
let currentIndex = 0;
// Keeps track of which movie is currently displayed

/*  PROMPT:
"What does 0 represent?"
- Students think arrays start at 1

 EXTENSION:
- Start at a random movie:
  currentIndex = Math.floor(Math.random() * movies.length);
*/

// SELECT DOM ELEMENTS
const imgElement = document.querySelector("#gallery");
const captionElement = document.querySelector("#caption");
const headingElement = document.querySelector("#galleryHeading");
const titleElement = document.querySelector("#title");

//Previous and Next buttons
const nextButton = document.querySelector("#next");
const prevButton = document.querySelector("#prev");

/*
 PROMPT:
"What happens if this ID doesn't match HTML?"

 COMMON CHALLENGES:
- Typos
- Missing #
- Script not using defer

 EXTENSION:
- Add a new element in HTML for movie title
  Then select it here:
  const titleElement = document.querySelector("#title");
*/



// DISPLAY FUNCTION


function showMovie(index) {
  const movie = movies[index]; 
// Get the movie object at the current index from the movies array

  imgElement.src = movie.src; 
// Set the image source (file path) to the movie's src property

  imgElement.alt = movie.alt; 
// Set the alt text of the image (for accessibility and description)

  titleElement.textContent = movie.title;
  //Show movie title

  captionElement.textContent = movie.alt; 
  // Show description

  headingElement.textContent = `Movie ${index + 1} of ${movies.length}`;
// Show which movie we are on (add 1 because index starts at 0)
// Also show the total number of movies using movies.length
}

/*
 TEACHER PROMPT:
"Why store movies[index] in a variable?"

 CHALLENGES:
- Using movies.src instead of movies[index].src
- Forgetting parameter

 EXTENSION:
- Display the movie title:
  titleElement.textContent = movie.title;

- Challenge students:
  "Can you show BOTH title and description?"
*/



// INITIAL DISPLAY


showMovie(currentIndex);
// Show first movie on load

/*
PROMPT:
"What happens if we remove this?"

 COMMON CHALLENGE:
- Nothing shows → confusion
*/


// NEXT BUTTON FUNCTION

function handleNextClick() {
  currentIndex++; 


  if (currentIndex >= movies.length) {
    currentIndex = 0; 
   
  }

  showMovie(currentIndex); 
}

/*
 PROMPT:
"What happens at the end?"

 COMMON CHALLENGES:
- Off-by-one errors
- Forgetting reset
*/

//  PREVIOUS BUTTON FUNCTION
function handlePrevClick() {
  currentIndex--; 
  // Move backward

  if (currentIndex < 0) {
    currentIndex = movies.length - 1; 
    // Jump to last movie
  }

  showMovie(currentIndex); 
}

/*
 PROMPT:
"Why movies.length - 1?"

 COMMON CHALLENGES:
- Using movies.length (breaks app)

*/



// EVENT LISTENERS
nextButton.addEventListener("click", handleNextClick);
prevButton.addEventListener("click", handlePrevClick);

/*
 PROMPT:
"What does this do in plain English?"

 COMMON CHALLENGES:
- Writing handleNextClick() instead of passing function-- handleNextClick()- runs immediately-- no () means when clicked
- Forgetting "click"

 EXTENSION:
- Add keyboard controls:

/*
 SLIDESHOW MODE:
Automatically change movies every 3 seconds

setInterval(() => {
  handleNextClick();
}, 3000);

*/