// Variables
let number = 10;       // the number to check
let remainder = number % 2; // remainder when divided by 2
let result;            // to store "even" or "odd"
let message;           // final output message

// If-Else logic
if (remainder === 0) {
  result = "even";
} else {
  result = "odd";
}

// Construct message
message = `The number ${number} is ${result}.`;

// Output
console.log(message);
