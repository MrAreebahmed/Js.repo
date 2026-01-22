
var val = prompt("Enter a character (number or letter):");
var code = val.charCodeAt(0);

if (code >= 48 && code <= 57) {
    console.log(val + " is a Number");
} 
else if (code >= 65 && code <= 90) {
    console.log(val + " is an Uppercase Letter");
} 
else if (code >= 97 && code <= 122) {
    console.log(val + " is a Lowercase Letter");
} 
else {
    console.log("It is not a number or letter");
}


var n1 = parseInt(prompt("Enter first integer:"));
var n2 = parseInt(prompt("Enter second integer:"));

if (n1 > n2) {
    console.log("The larger number is " + n1);
} 
else if (n2 > n1) {
    console.log("The larger number is " + n2);
} 
else {
    console.log("Both are equal");
}


var num = parseInt(prompt("Enter a number:"));

if (num > 0) {
    console.log("Positive number");
} 
else if (num < 0) {
    console.log("Negative number");
} 
else {
    console.log("Number is Zero");
}


var c = prompt("Enter a letter:");
c = c.toLowerCase(); 

if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
    console.log("It is a vowel");
} else {
    console.log("It is not a vowel");
}


var pass = "pakistan123";
var user_pass = prompt("Enter password:");

if (user_pass === "") {
    console.log("Please enter your password");
} 
else if (user_pass === pass) {
    console.log("Correct! Password matches");
} 
else {
    console.log("Incorrect password");
}


var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} 
else {
    greeting = "Good evening";
}
console.log(greeting);

var time = parseInt(prompt("Enter time (like 1900):"));

if (time >= 0000 && time < 1200) {
    console.log("Good morning!");
} 
else if (time >= 1200 && time < 1700) {
    console.log("Good afternoon!");
} 
else if (time >= 1700 && time < 2100) {
    console.log("Good evening");
} 
else if (time >= 2100 && time <= 2359) {
    console.log("Good night!");
}


var stdNames = []; 
var stdObj = new Array();
var strArr = ["Ali", "Ahmed"];
var numArr = [10, 20, 30];
var boolArr = [true, false];
var mixArr = ["Ali", 20, true];


var edu = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

console.log("Qualifications:");
for (var i = 0; i < edu.length; i++) {
    console.log((i + 1) + ") " + edu[i]);
}

var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var total = 500;

console.log("Student Scores:");
console.log("Score of " + students[0] + " is " + scores[0] + ". Percentage: " + (scores[0]/total)*100 + "%");
console.log("Score of " + students[1] + " is " + scores[1] + ". Percentage: " + (scores[1]/total)*100 + "%");
console.log("Score of " + students[2] + " is " + scores[2] + ". Percentage: " + (scores[2]/total)*100 + "%");


var colors = ["Red", "Green", "Blue"];
console.log("Initial colors: " + colors);


var c1 = prompt("Color to add at start?");
colors.unshift(c1);
console.log("After adding start: " + colors);


var c2 = prompt("Color to add at end?");
colors.push(c2);
console.log("After adding end: " + colors);


colors.unshift("Purple", "Orange");
console.log("After adding 2 more: " + colors);


colors.shift();
console.log("After deleting first: " + colors);


colors.pop();
console.log("After deleting last: " + colors);


var idx = prompt("At which index to add?");
var colorName = prompt("Color name?");
colors.splice(idx, 0, colorName);
console.log("After adding at index " + idx + ": " + colors);


var dIdx = prompt("At which index to delete?");
var count = prompt("How many to delete?");
colors.splice(dIdx, count);
console.log("Final colors: " + colors);

// --- Q10: Sort ---
var s = [320, 230, 480, 120];
console.log("Scores: " + s);
s.sort();
console.log("Ordered Scores: " + s);

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selected = cities.slice(2, 4);
console.log("Cities: " + cities);
console.log("Selected: " + selected);

var arr = ["This ", " is ", " my ", " cat"];
console.log("Array: " + arr);
console.log("String: " + arr.join(""));


var q = ["keyboard", "mouse", "printer", "monitor"];
console.log("Devices: " + q);
console.log("Out: " + q.shift());
console.log("Out: " + q.shift());
console.log("Out: " + q.shift());
console.log("Out: " + q.shift());


var st = ["keyboard", "mouse", "printer", "monitor"];
console.log("Devices: " + st);
console.log("Out: " + st.pop());
console.log("Out: " + st.pop());
console.log("Out: " + st.pop());
console.log("Out: " + st.pop());


var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
console.log("Phone Manufacturers:");
console.log(phones);