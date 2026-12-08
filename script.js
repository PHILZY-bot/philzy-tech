
/* =================================
   1. WELCOME MESSAGE
================================= */

function showWelcome() {

    alert("Welcome to PHILZY TECH!");

}


/* =================================
   2. CONTACT BUTTON
================================= */

function contactUs() {

    alert("Thank you for choosing PHILZY TECH!");

}


/* =================================
   3. CHANGE WEBSITE THEME
================================= */

function changeTheme() {

    document.body.style.backgroundColor = "purple";

}


/* =================================
   4. DISPLAY CURRENT YEAR
================================= */

const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;


/* =================================
   5. SIMPLE FORM MESSAGE
================================= */

function submitForm() {

    alert("Thank you! Your message has been received.");

}
