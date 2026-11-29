 //Allison Hanna objects 

 "use strict";
  
 // Step 1: Create an initial person object with some default values
 let person = {
    fname: "Andrew",
    lname: "Gregor",
    age: 26,
    city: "Kansas City",
    favoriteColor: "Green"
  };

//2. Select elements on the page
// These connect JavaScript to HTML elements

// The form element itself
const form = document.querySelector("#personForm");

// Form input fields (what the user types into)--at the bottom
const fnameForm = document.querySelector("#fnameInput");
const lnameForm = document.querySelector("#lnameInput");
const cityInput = document.querySelector("#cityInput");
const favcolor =document.querySelector("#colorInput");

// These are DISPLAY elements (where data shows on the page)-- at the top of the page
const nameDisplay = document.querySelector("#name"); // first name and last name together
const cityForm = document.querySelector("#city");
const colorForm = document.querySelector("#color");

// Message area (for feedback to user) -- a message will be show when the name is added
const message = document.querySelector("#message");
const greeting = document.querySelector("#greeting");


// 3. DISPLAY FUNCTION

// This function takes a person object and displays it on the page at the top
function showPersonInfo(personObject){
  // Combine first and last name into one line 
  nameDisplay.textContent = `${personObject.fname} ${personObject.lname}`;
  cityForm.textContent = personObject.city;
  colorForm.textContent = personObject.favoriteColor;
}

  //Step 4: Call the function to display the default person when the page loads
// This displays the original "Andrew Gregor" info
  showPersonInfo(person);

  // 5: Add an event listener to the form to handle user input
 
  form.addEventListener("submit", function(submitForm) {
  submitForm.preventDefault(); // stop page from refreshing so the info can be kept
  

  // 6: Create a new person object using values from the form

  // Create a new object using the user's input
  const newPerson = {
    fname: fnameForm.value,           // Get first name from input
    lname: lnameForm.value,           // Get last name from input
    city: cityInput.value, // Get city
    favoriteColor: favcolor.value // Get color
  };

   // 7: Update the info on the page by calling the display function
    showPersonInfo(newPerson);
    

  // 8. MESSAGE and greeting 
 // Display confirmation message
  message.textContent = "A new person has been added!";
  message.style.backgroundColor = "#94eb9b";

  // Display a personalized greeting
 greeting.textContent = `Hello! My name is ${newPerson.fname} ${newPerson.lname} and I live in ${newPerson.city}. My favorite color is ${newPerson.favoriteColor}`;
  greeting.style.backgroundColor = "#e5e5b5";

 // Step 10: Reset the form so it's ready for a new entry
     /* Reset the form */
    form.reset();
  })