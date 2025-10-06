// Practice: Common Array Methods and
// Length
// Instructions
// You are working as a developer for a local café that needs a system to track
// customer orders. The café serves drinks and pastries, and orders are stored in a
// 2D array, where each row represents a category (drinks or pastries), and each
// column represents an order within that category.
// Your task is to use the .length property to track the number of items in the
// café’s order system dynamically.
// Tasks
// Task 1: Create the Order System
// Create a multi-dimensional array called orders with two rows:
// ● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
// ● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”,
// “Bagel”).
let orderSystem = [
    ["Latte", "Tea", "Espresso"],
    ["Croissant", "Muffin", "Bagel"]
]

// Task 2: Log the number of drinks and number of pastries by using .length on each
// row.
console.log(orderSystem[0].length);
console.log(orderSystem[1].length);

// Task 3: Access Orders Using Bracket Notation
// Use bracket notation to log a specific drink and a specific pastry using
// hardcoded numbers. For example, you might want to log the first drink and last
// pastry. Do this for three combinations.
console.log("My choice:" + orderSystem[0][1] + "&" + orderSystem[1][0]);
console.log("My choice:" + orderSystem[0][2] + "&" +  orderSystem[1][0]);
console.log("My choice:" + orderSystem[0][0] + "&" +  orderSystem[1][1]);

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 2; 
let pastryIndex = 1;
console.log("Dynamic choice: " + orderSystem[0][drinkIndex] + " & " + orderSystem[1][pastryIndex]);

// Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
// dynamically adjusts to the number of items using .length.

let drinks = [];
for (let i = 0; i < orderSystem[0].length; i++){
    drinks.push(orderSystem[0][i]);
}
console.log(drinks);
// Task 6: Add a New Order & Track Length
// Suppose a new order has been placed: a customer ordered a flat white. Add “flat
// white” to the drinks category dynamically. Log the updated number of drinks after
// the addition.
// Declare two variables and use them with bracket notation to log the selected order
// dynamically.

orderSystem[0].push("flat white");
console.log("Updated number of drinks: " + orderSystem[0].length);
let order1, order2;
order1 = orderSystem[0][1] + "&" + orderSystem[1][0];
order2 = orderSystem[0][0]  + "&" + orderSystem[1][1];
console.log("first order: " + order1 +"\nsecond order: " + order2);
