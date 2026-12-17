"use strict";
/*
   Final Project - Massive Gains Club
   File: script.js 
   Author: Exaviann Gama
   Date:   12/16/26
   Part 1 (About Us page): finds today's day of the week, shows today's hours
   in a message, and highlights today's row in the hours table.
   Part 2 (Registration page): validates the membership form.
   Part 3 (Creativity page): BMI calculator and the New quote button.
*/

/*  Array: day names. The position (index) matches the number from getDay(): 0 = Sunday ... 6 = Saturday  */
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


/*  Function 1: takes a day number  and returns that day's hours as text  
 These hours must match the table in index.html */
function getHoursForDay(dayNumber) {
   let hours;

   switch (dayNumber) {
      case 0:                       // Sunday
         hours = "Closed";
         break;
      case 5:                       // Friday
         hours = "6:00am - 4:00pm";
         break;
      case 6:                       // Saturday
         hours = "8:00am - 6:00pm";
         break;
      default:                      // Monday - Thursday
         hours = "6:00am - 6:00pm";
   }

   return hours;
}


function showTodayMessage(dayName, hours) {
   const message = document.getElementById("todayHours");

   // This one file runs on every page, so only continue if the element exists
   if (message) {
      if (hours === "Closed") {
         message.textContent = "We are closed today (" + dayName + ").";
      } else {
         message.textContent = "Today (" + dayName + ") we are open " + hours + ".";
      }
   }
}


/*  Function 3 highlights today's row in the hours table */
function highlightToday(dayName) {
   const table = document.getElementById("hoursTable");

   if (table) {
      const rows = table.querySelectorAll("tbody tr");

      for (let i = 0; i < rows.length; i++) {
         const rowDay = rows[i].querySelector("th").textContent;

         if (rowDay === dayName) {
            rows[i].classList.add("today");
         } else {
            rows[i].classList.remove("today");
         }
      }
   }
}


/*  Run the code get today's date, then call the functions  */
const today = new Date();                    // same Date object I used in the countdown clock
const todayNumber = today.getDay();          // number from 0 to 6
const todayName = dayNames[todayNumber];

showTodayMessage(todayName, getHoursForDay(todayNumber));
highlightToday(todayName);


/* 
   PART 2: MEMBERSHIP REGISTRATION FORM (register.html)
    */

const MIN_AGE = 16;
const MAX_AGE = 99;

/*  Array: the id of every required field. The loops below go through this list  */
const requiredFields = [
   "full-name", "email", "phone", "age", "membership-type",
   "start-date", "goals", "emergency-name", "emergency-phone"
];


/*  Function: takes an email and returns true if it looks like name@domain.com */
function isValidEmail(email) {
   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   return emailPattern.test(email);
}


/*  Function: takes a phone number and returns true for 555-123-4567, (555) 123-4567 or 5551234567 */
function isValidPhone(phone) {
   const phonePattern = /^(\(\d{3}\)\s?|\d{3}[-.\s]?)\d{3}[-.\s]?\d{4}$/;
   return phonePattern.test(phone);
}


function getPlanPrice(plan) {
   let price;

   switch (plan) {
      case "monthly":
         price = "Monthly plan: $29 per month";
         break;
      case "annual":
         price = "Annual plan: $299 per year";
         break;
      case "student":      // student and senior share the same price,
      case "senior":       // so the first case has no break and "falls through"
         price = "Student / Senior plan: $19 per month";
         break;
      default:
         price = "Select a plan to see the price.";
   }

   return price;
}


/*  Function checks ONE field and returns an error message, "" means it is okay  */
function getFieldError(fieldId) {
   const field = document.getElementById(fieldId);
   const value = field.value.trim();

   // A number box gives back "" if letters were typed, so check for that first
   if (fieldId === "age" && field.validity.badInput) {
      return "Age must be a number.";
   }

   if (value === "") {
      return "This field is required.";
   }

   switch (fieldId) {
      case "full-name":
      case "emergency-name":
         if (value.length < 2) {
            return "Name must be at least 2 characters.";
         }
         break;
      case "email":
         if (!isValidEmail(value)) {
            return "Enter a valid email, like name@example.com.";
         }
         break;
      case "phone":
      case "emergency-phone":
         if (!isValidPhone(value)) {
            return "Enter a phone number like 555-123-4567 or (555) 123-4567.";
         }
         break;
      case "age": {
         const age = Number(value);
         if (isNaN(age)) {
            return "Age must be a number.";
         }
         if (!Number.isInteger(age) || age < MIN_AGE || age > MAX_AGE) {
            return "Age must be a whole number from " + MIN_AGE + " to " + MAX_AGE + ".";
         }
         break;
      }
      case "goals":
         if (value.length < 10) {
            return "Please write at least 10 characters about your goals.";
         }
         break;
   }

   return "";
}


function showFieldError(fieldId, message) {
   document.getElementById(fieldId + "-error").textContent = message;
   document.getElementById(fieldId).classList.add("invalid");
}


function clearFieldError(fieldId) {
   document.getElementById(fieldId + "-error").textContent = "";
   document.getElementById(fieldId).classList.remove("invalid");
}


function checkField(fieldId) {
   const message = getFieldError(fieldId);

   if (message !== "") {
      showFieldError(fieldId, message);
   } else {
      clearFieldError(fieldId);
   }

   return message;
}


function getWorkoutTime() {
   const radios = document.querySelectorAll('input[name="workout-time"]');

   for (let i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
         return radios[i].value;
      }
   }

   return "";
}


function checkWorkoutTime() {
   let message = "";

   if (getWorkoutTime() === "") {
      message = "Please choose a preferred workout time.";
   }

   document.getElementById("workout-time-error").textContent = message;
   return message;
}


/*  Function checks the whole form and returns an array of all the error messages  */
function validateForm() {
   const errors = [];

   for (let i = 0; i < requiredFields.length; i++) {
      const message = checkField(requiredFields[i]);
      if (message !== "") {
         errors.push(message);
      }
   }

   const timeMessage = checkWorkoutTime();
   if (timeMessage !== "") {
      errors.push(timeMessage);
   }

   if (!document.getElementById("terms").checked) {
      const termsMessage = "You must agree to the terms to join.";
      showFieldError("terms", termsMessage);
      errors.push(termsMessage);
   } else {
      clearFieldError("terms");
   }

   return errors;
}


function handleSubmit(event) {
   // Always stop the page from reloading (there is no server in this project)
   event.preventDefault();

   const messageBox = document.getElementById("form-message");
   const errors = validateForm();

   if (errors.length > 0) {
      messageBox.textContent = "Please fix the " + errors.length + " problem(s) marked below.";
      messageBox.className = "form-message error";
   } else {
      const firstName = document.getElementById("full-name").value.trim().split(" ")[0];
      messageBox.textContent = "Welcome to Massive Gains Club, " + firstName + "!";
      messageBox.className = "form-message success";
   }

   messageBox.scrollIntoView({ behavior: "smooth", block: "center" });
}


function handleReset() {
   for (let i = 0; i < requiredFields.length; i++) {
      clearFieldError(requiredFields[i]);
   }
   clearFieldError("terms");
   document.getElementById("workout-time-error").textContent = "";

   const messageBox = document.getElementById("form-message");
   messageBox.textContent = "";
   messageBox.className = "form-message";

   document.getElementById("plan-price").textContent = getPlanPrice("");
}


function handleFieldChange(event) {
   checkField(event.target.id);
}


function showPlanPrice() {
   const select = document.getElementById("membership-type");
   document.getElementById("plan-price").textContent = getPlanPrice(select.value);
}


function handleSelectPlan(event) {
   // data-plan="monthly" in the HTML tells us which plan was clicked
   const plan = event.target.dataset.plan;
   const select = document.getElementById("membership-type");

   select.value = plan;
   showPlanPrice();
   clearFieldError("membership-type");
   select.focus();
}


/*  Connect everything: only runs on pages that have the registration form  */
const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
   registrationForm.addEventListener("submit", handleSubmit);
   registrationForm.addEventListener("reset", handleReset);
   document.getElementById("membership-type").addEventListener("change", showPlanPrice);

   for (let i = 0; i < requiredFields.length; i++) {
      document.getElementById(requiredFields[i]).addEventListener("change", handleFieldChange);
   }

   const workoutRadios = document.querySelectorAll('input[name="workout-time"]');
   for (let i = 0; i < workoutRadios.length; i++) {
      workoutRadios[i].addEventListener("change", checkWorkoutTime);
   }

   document.getElementById("terms").addEventListener("change", function () {
      if (document.getElementById("terms").checked) {
         clearFieldError("terms");
      }
   });

   const planButtons = document.querySelectorAll(".select-plan");
   for (let i = 0; i < planButtons.length; i++) {
      planButtons[i].addEventListener("click", handleSelectPlan);
   }
}



/* 
   PART 3: CREATIVITY PAGE (creativity.html)
   */

/*  Array: the BMI ranges. Each item has the highest BMI for that range, its name, and a tip */
const bmiRanges = [
   { max: 18.5,     name: "Underweight",   tip: "Our Nutrition Coaching can help you build a plan to gain strength and healthy weight." },
   { max: 25,       name: "Healthy range", tip: "Keep it up! Strength training helps you stay strong and keep your progress." },
   { max: 30,       name: "Overweight",    tip: "Cardio Endurance classes and Nutrition Coaching are a great place to start." },
   { max: Infinity, name: "Obesity range", tip: "Start with low-impact training and talk with one of our coaches about a safe plan." }
];

/*   motivational quotes and who said them, the New quote button picks one at random  */
/* These are original quotes I came up with */
const quotes = [
   { text: "Strong is built one rep at a time.",                 author: "Coach Marko Gates" },
   { text: "Show up on the hard days. That's where gains live.", author: "Coach Marko Gates" },
   { text: "Your only competition is who you were yesterday.",   author: "Massive Gains Club" },
   { text: "Form first, then weight. Every single time.",        author: "Coach Marko Gates" },
   { text: "Small steps every day add up to massive gains.",     author: "Massive Gains Club" }
];

let currentQuote = 0;


function calculateBmi(heightInches, weightPounds) {
   // Standard formula for pounds and inches: 703 x weight / height squared
   const bmi = (703 * weightPounds) / (heightInches * heightInches);
   return Math.round(bmi * 10) / 10;
}


function getBmiRange(bmi) {
   for (let i = 0; i < bmiRanges.length; i++) {
      if (bmi < bmiRanges[i].max) {
         return bmiRanges[i];
      }
   }
   return bmiRanges[bmiRanges.length - 1];
}


function getActivityTip(level) {
   let tip;

   switch (level) {
      case "low":
         tip = "Try 2 or 3 short workouts a week to build the habit.";
         break;
      case "medium":
         tip = "Add one more training day or a group class to keep progressing.";
         break;
      case "high":
         tip = "Plan rest days so your body can recover and grow stronger.";
         break;
      default:
         tip = "";
   }

   return tip;
}


function getNumberError(fieldId, label, min, max) {
   const field = document.getElementById(fieldId);
   const value = field.value.trim();

   if (field.validity.badInput) {
      return label + " must be a number.";
   }
   if (value === "") {
      return label + " is required.";
   }

   const number = Number(value);
   if (number < min || number > max) {
      return label + " must be from " + min + " to " + max + ".";
   }

   return "";
}


function checkBmiField(fieldId, label, min, max) {
   const message = getNumberError(fieldId, label, min, max);

   document.getElementById(fieldId + "-error").textContent = message;

   if (message !== "") {
      document.getElementById(fieldId).classList.add("invalid");
      return false;
   } else {
      document.getElementById(fieldId).classList.remove("invalid");
      return true;
   }
}


function handleBmiSubmit(event) {
   // Stop the page from reloading so the result shows right away
   event.preventDefault();

   const result = document.getElementById("bmi-result");

   const heightOk = checkBmiField("height", "Height", 36, 96);
   const weightOk = checkBmiField("weight", "Weight", 50, 700);

   if (!heightOk || !weightOk) {
      result.textContent = "Please fix the fields marked above.";
      return;
   }

   const height = Number(document.getElementById("height").value);
   const weight = Number(document.getElementById("weight").value);

   const bmi = calculateBmi(height, weight);
   const range = getBmiRange(bmi);
   const activityTip = getActivityTip(document.getElementById("activity").value);

   result.textContent = "";

   const bmiLine = document.createElement("p");
   const bmiNumber = document.createElement("strong");
   bmiNumber.textContent = "BMI: " + bmi;
   bmiLine.appendChild(bmiNumber);
   result.appendChild(bmiLine);

   const rangeLine = document.createElement("p");
   rangeLine.textContent = "Range: " + range.name;
   result.appendChild(rangeLine);

   const tipLine = document.createElement("p");
   tipLine.textContent = range.tip + " " + activityTip;
   result.appendChild(tipLine);
}


function handleBmiReset() {
   document.getElementById("bmi-result").textContent = "Your BMI and range will appear here.";

   const fields = ["height", "weight"];
   for (let i = 0; i < fields.length; i++) {
      document.getElementById(fields[i] + "-error").textContent = "";
      document.getElementById(fields[i]).classList.remove("invalid");
   }
}


/*  Event handler runs when New quote is clicked. Picks a random quote that is different from the current one  */
function showNewQuote() {
   let newIndex = currentQuote;

   while (newIndex === currentQuote) {
      newIndex = Math.floor(Math.random() * quotes.length);
   }

   currentQuote = newIndex;
   document.getElementById("quote-text").textContent = quotes[newIndex].text;
   document.getElementById("quote-author").textContent = quotes[newIndex].author;
}


/*  Connect everything  only runs on the creativity page  */
const bmiForm = document.getElementById("bmi-form");

if (bmiForm) {
   bmiForm.addEventListener("submit", handleBmiSubmit);
   bmiForm.addEventListener("reset", handleBmiReset);
}

const quoteButton = document.getElementById("new-quote");

if (quoteButton) {
   quoteButton.addEventListener("click", showNewQuote);
}