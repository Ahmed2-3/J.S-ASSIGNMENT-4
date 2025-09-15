// Chapter 17-20
// Initialized multidimensional array
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
for (var i = 0; i < matrix.length; i++) {
  console.log(matrix[i].join(" "));
}


// print numeric counting 1-10
for (var a = 1; a <= 10; a++) {
  console.log(a,)
}

// print multiplication table
var tableNo = prompt("Enter a Number to show it's multiplication table");
var tableNo = prompt("Enter length multiplication table");

for (var a = 1; a <= 30; a++) {
  document.write
    (tableNo, "x", a, "=", tableNo * a, "<br>");
}
{
  console.log(tableNo, "x", a, "=", tableNo * a, "<br>");
}

// fruits
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
console.log("apple", "banana", "mango", "orange", "strawberry",

)
for (var i = 0; i < fruits.length; i++) {
  console.log("Element at index " + i + " is " + fruits[i]);
}

// a. Counting: 1 to 15
document.write("<br><br><b>a. Counting:</b><br>");
for (var i = 1; i <= 15; i++) {
  document.write(i + ", ");
}

document.write("<br><br>");

// b. Reverse counting: 10 to 1
document.write("<b>b. Reverse counting:</b><br>");
for (var i = 10; i >= 1; i--) {
  document.write(i + ", ");
}

document.write("<br><br>");

// c. Even numbers: 0 to 20
document.write("<b>c. Even:</b><br>");
for (var i = 0; i <= 20; i += 2) {
  document.write(i + ", ");
}

document.write("<br><br>");

// d. Odd numbers: 1 to 19
document.write("<b>d. Odd:</b><br>");
for (var i = 1; i < 20; i += 2) {
  document.write(i + ", ");
}

document.write("<br><br>");

// e. Series: 2k, 4k, ..., 20k
document.write("<b>e. Series:</b><br>");
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k, ");
}

// Bakery items array
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// Prompt user for input
var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// Convert user input to lowercase to match array items
var item = userInput.toLowerCase();

// Check if item exists in the array
var found = false;
var index;

for (var i = 0; i < A.length; i++) {
  if (A[i] === item) {
    found = true;
    index = i;
    break;
  }
}

// Show result
if (found) {
  alert(item + " is available at index " + index + " in our bakery.");
} else {
  alert("We are sorry. " + item + " is not available in our bakery.");
}



// Given array
var A = [24, 53, 78, 91, 12];

// Find largest number
var largest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}
document.write(" <br><br> Array items: " + A.join(",") + "<br>");
document.write(" The largest number is " + largest + "<br><br>");

// Find smallest number
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}
document.write("Array items: " + A.join(",") + "<br>");
document.write("The smallest number is " + smallest, "<br><br>");


// Table of 5
document.write("Multiples of 5 ranging 1 to 100: <br>");

for (var i = 5; i <= 100; i += 5) {
  document.write(i + ", ");
}

// chapter 17-20 End

// Chapter 21-25 start
// Question 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
document.write("<br> <br> Hello, " + fullName + "!<br><br>");

// Question 2
var favPhone = prompt("Enter your favorite mobile phone model:");
document.write("My favorite phone is: " + favPhone + "<br>");
document.write("Length of string: " + favPhone.length + "<br> <br> ");

// Question 3

var word = "Pakistani";
var indexN = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + indexN);

// Question 4
var sentence = "Hello World";
var lastIndexL = sentence.lastIndexOf("l");
document.write("<br><br>String: " + sentence + "<br>");
document.write("Last index of 'l': " + lastIndexL + "<br><br>");

// Question 5

var word = "Pakistani";
var indexN = word.indexOf("i");
document.write("String: " + word + "<br>");
document.write("Index of 'i': " + indexN + "<br><br>");

// Question 6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "!");


// Quetion 7
var originalWord = "Hyderabad";
var newWord = originalWord.replace("Hyder", "Islam", "<br><br>");
document.write(newWord);


// Question 8
var message = "<br> <br> Ali and Sami are best friends. They play cricket and football together. <br>";
var newMessage = message.replace(/and/g, "&");
document.write(newMessage);

// Question 9
var str = " 472";
document.write("Value : " + str + "<br>")
document.write("Type : " + typeof str + "<br> <br>")

// Question 11
var words = userInput.split(" ");
var titleCaseString = "";

for (var i = 0; i < words.length; i++) {
  var word = words[i];
  if (word.length > 0) {
    titleCaseString += word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    if (i < words.length - 1) {
      titleCaseString += " ";
    }
  }
}


// Question 12
var num = 35.36;
var numAsString = String(num);
var result = numAsString.replace('.', '');

document.write("Number: " + num + "<br>");
document.write("Result: " + result + "<br> <br>");


// Question 13
var username = prompt("Enter your username:");
var specialChars = ['@', '.', ',', '!'];
var containsSpecialChar = false;
for (var i = 0; i < specialChars.length; i++) {
  if (username.indexOf(specialChars[i]) !== -1) {
    containsSpecialChar = true;
    break; // Exit loop if a special character is found
  }
} if (containsSpecialChar) {
  alert("Please enter a valid username (without @, ., ,, !).");
} else {
  alert("Username '" + username + "' is valid.");
}



// Question 14

var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
var found = false;
var index = -1;
var i = 0;
while (i < bakeryItems.length) {
    if (bakeryItems[i].toLowerCase() === userInput) {
        found = true;
        index = i;
        break;
    }
    i++;
}
if (found) {
    alert("cookie is available at index " + index + " in our bakery");
} else {
    alert("We are sorry. " + userInput + " is not available in our bakery");
}


// Question 15
function validatePassword(password) {
    // Check if the password starts with a number
    var firstChar = password.charCodeAt(0);
    var startsWithNumber = (firstChar >= 48 && firstChar <= 57); // ASCII for '0' to '9'

    if (startsWithNumber) {
        console.log("Password can not begin with a number");
        return false;
    }

    // Check for presence of alphabets and numbers
    var hasAlphabet = false;
    var hasNumber = false;

    for (var i = 0; i < password.length; i++) {
        var charCode = password.charCodeAt(i);
        // Check for alphabets (a-z, A-Z)
        if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) {
            hasAlphabet = true;
        }
        // Check for numbers (0-9)
        else if (charCode >= 48 && charCode <= 57) {
            hasNumber = true;
        }
    }

    if (!hasAlphabet || !hasNumber) {
        console.log("It should contain alphabets and numbers");
        return false;
    }

    return true;
}
var isValid = false;
var enteredPassword;

while (!isValid) {
    enteredPassword = prompt(" enter a password.");
    if (enteredPassword === null) { // Handle user canceling the prompt
        console.log("Password entry cancelled.");
        break;
    }
    isValid = validatePassword(enteredPassword);
    if (!isValid) {
        console.log("Please enter a valid password");
    }
}

if (isValid) {
    console.log("Password accepted: " + enteredPassword);
}

// Question 16
var university = "University of Karachi";
var universityArray = university.split("");
for (var i = 0; i < universityArray.length; i++) {
    document.write(universityArray[i] + "<br> <br>");
}


// Question 17
var userInput = prompt("Enter a string:");
var lastChar = userInput[userInput.length - 1];
alert("The last character of your input is: " + lastChar);



// Quetion 18

var text = "The quick brown fox jumps over the lazy dog";

var lowerCaseText = text.toLowerCase();
var count = 0;
var words = lowerCaseText.split(' ');
for (var i = 0; i < words.length; i++) {
    if (words[i] === 'the') {
        count++;
    }
}
console.log("The quick brown fox jumps over the lazy dog")
console.log("There are " + count + " occurrence(s) of word 'the'");







// Chapter 21-25 end


