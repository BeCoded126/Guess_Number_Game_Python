// let age;

// const myText = document.getElementById("myText");
// const action = document.getElementById("submit");
// const myH1 = document.getElementById("myH1");

// action.onclick = function () {
//   age = myText.value;
//   age = Number(age);

//   if (age > 100) {
//     myH1.textContent = "TOO OLD";
//   } else if (age == 100) {
//     myH1.textContent = "ALMOST TOO OLD";
//   } else if (age < 100 && age >= 80) {
//     myH1.textContent = "YOU'RE GETTING UP THERE";
//   } else if (age < 80) {
//     myH1.textContent = "YOUNG ";
//   }
// };

// let age = 12;

// let message = age >= 18 ? "You're an Adult" : "You're a child";
// console.log(message);

// let time = 19;

// let greeting = time >= 18 ? "Good morning" : "Good Afternoon!";
// console.log(greeting);

// let isStudent = false;

// let message = isStudent == true ? "Come to school!" : " Got get a job, weirdo!";

// console.log(message);

// let amount = 105;

// let message = amount >= 100 ? 10 : 0;

// console.log(`Your total amount is $${amount - (amount * message) / 100}.`);

// let testScore = 65;
// let letterGrade;

// switch (true) {
//   case testScore >= 0 && testScore <= 59:
//     console.log("F");
//     break;

//   case testScore >= 60 && testScore <= 69:
//     console.log("D");
//     break;

//   case testScore >= 70 && testScore <= 79:
//     console.log("C");
//     break;

//   case testScore >= 80 && testScore <= 89:
//     console.log("B");
//     break;

//   case testScore >= 90 && testScore <= 100:
//     console.log("A");
//     break;
// }

// for (i = 0; i <= 100; i += 1) {
//   if (i == "20") {
//     continue;
//   } else {
//     console.log(i);
//   }
// }

// let title = document.getElementById("username");

// let username = "";

// while (username === "" || username === null) {
//   username = window.prompt("Please Type Name");
// }

// title.textContent = `Welcome, ${username}!`;
// console.log(`Welcome, ${username}!`);

// let loggedin = false;
// let username;
// let password;

// while (!loggedin) {
//   username = window.prompt("Enter your Username");
//   password = window.prompt("Enter your Password");

//   if (username === "Brandon" && password === "bcd126") {
//     loggedin = true;
//     console.log("You are logged in!");
//   } else {
//     console.log("Invalid credentials. Please try again!");
//   }
// }

// let colors = ["Red", "Orange", "Yellow", "Green", "Blue"];

// for (x of colors) {
//   if (x == "Green") {
//     break;
//   } else {
//     console.log(x);
//   }
// }

// function happyBirthday(age, username) {
//   console.log("Happy Birthday to You");
//   console.log("Happy Birthday to You");
//   console.log(`Happy Birthday to You ${username}`);
//   console.log(`You are ${age} years old today!`);
// }

// happyBirthday(",BraJHndon.", 293);

// function add(x, y) {
//   let result = x + y;
//   return result;
// }

// console.log(add(2233, 3));

// let user = { name: "Brandon", age: 30 };

// let olderUser = user;
// olderUser.age = 31;

// let car = { brand: "Tesla", model: "Model S" };

// // TODO: Add a new property called `year` with value 2022

// let carYear = car;
// car.year = 2022;

// console.log(car);

// let product = { name: "Laptop", price: 1200, discount: "10%" };

// // TODO: Remove the 'discount' property

// let deleteDiscount = product;
// delete deleteDiscount.discount;

// let user = {
//   name: "Ray",
//   friends: ["Sam", "Alex"],
// };

// // TODO: Add "Jordan" to the friends array

// let newUser = user;

// newUser.friends.push("Jordan");

// let todos = [
//   { task: "Workout", done: true },
//   { task: "Code", done: true },
//   { task: "Pray", done: false },
// ];

// // TODO: Set all `done` values to `false`

// let newTodos = todos;

// for (i = 0; (i = newTodos.length); i++) {
//   if (newTodos.done == true) {
//     newTodos.done == false;
//   } else {
//     false == false;
//   }
// }

// console.log(i);

const person1 = {
  firstName: "Spongebob",
  lastName: "Squarepants",
  age: 30,
  isEmployed: true,
};

console.log(person1.firstName);
console.log(person1.age);
console.log(person1.isEmployed);

const person2 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 23,
  isEmployed: false,
};

console.log(person2.firstName);
console.log(person2.age);
console.log(person2.isEmployed);

`Create a person object with properties name, age, and hobbies (an array). How would you access the second hobby?`;

// const person = {
//   name: "Bob",
//   age: 12,
//   hobbies: "Playing Basketball",
// };

// const numbers = [5, 8, 13, 22, 27];
// const updated = numbers.filter((num) => num % 2 == 0);

const names = ["alice", "bob", "charlie"];

const up = names.forEach((names) => {
  console.log(names.toUpperCase());
});

const array = [23, 45, 23, 123, 23];

const newArray = array.reduce((acc, go) => go + acc, 0);

console.log(newArray);
