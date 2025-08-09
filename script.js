// 1. Comparison Operators

// * Use the == operator to compare two numeric inputs and demonstrate equality checking.
var num1 =10;
var num2 = 20;
console.log(num1 == num2); // answer false, this is loose equality
console.log(num1 !== num2); // answer true, this is strict inequality


// * Implement an age verification program using the >= operator. Display "Eligible" if the age is 18 or greater;
// otherwise, display "Not Eligible".
var age = Number(prompt("Enter your age:"));
if(age >= 18 ){
    console.log("Eligible");
} else{
    console.log("Not Eligible");
}


// 2. If-Else & Nested Conditions

// * Develop a grading system based on user-provided marks:
// a. 80 and above: A
// b. 60-79: B
// c. 40-59: C
// d. Below 40: Fail
var marks= Number(prompt("Enter your marks:"));
if(marks >= 80){
    console.log("Grade A");
}
else if(marks >= 60 && marks < 80){
    console.log("Grade B");
}
else if(marks >=40 && marks < 60){
    console.log("Grade C");
}
else{
    console.log("Fail");
}


// * Create a score evaluation program:
// a. Scores greater than 90: "Excellent"
// b. Scores between 70 and 90 (inclusive): "Good"
// c. Scores less than 70: "Needs Improvement"
var score = Number(prompt("Enter your score:"));
if(score > 90){
    console.log("Excellent");
}
else if(score >= 70 && score <=90){
    console.log("Good");
}
else{
    console.log("Needs Improvement");
}


// 3. Arrays

// *Initialize an array containing five fruit names. Then, print both the first and last elements of this array to the
// console.
var fruits =["Apple", "Banana", "Cherry", "Date", "Elderberry"];
console.log(fruits[0]);
console.log(fruits[4]);


// 4. Adding, Removing, Inserting, Extracting Elements

// * Append a new element to an existing array using js method method, then print the modified array.
fruits.push("Fig"); // using push method to add an element at the end
console.log(fruits); // prints the modified array
var newFruits = [...fruits, "Grape"]; // using spread operator to create a new array with an additional element
console.log(newFruits); // prints the new array with the added element


// * Remove the last element from an array using js method method and then print the altered array.
fruits.pop();
console.log(fruits);


// * Add an element to the beginning of an array using the appropriate JavaScript method and print the result.
fruits.unshift("Avocado");
console.log(fruits);


// * Remove the first element of an array using the designated method and display the array's new state.
fruits.shift();
console.log(fruits);


// * Insert a new element at a specific midpoint within an array using an appropriate method, then print the array to
// confirm the insertion.
fruits.splice(2, 0, "Coconut"); // inserting "Coconut" at index 2
console.log(fruits);


// * Extract a specific element from an array into a newly created array using the relevant JavaScript method and
// display both arrays.
var extractedFruit = ["Peach", ...fruits.slice(1, 2)];
console.log(extractedFruit);
console.log(fruits);


// 5. For Loops

// * Use a for loop to generate and print the inverse multiplication table of 5 (e.g., 50, 45, ..., 5).
for (var i = 10; i >= 1; i--){
     let result = 5 * i;
     console.log(result);
}


// * Implement a flag variable within a for loop to check if a specific number is present in an array. If found, print
// "Found" and terminate the loop immediately.
var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
var found = false;
for (let i = 0; i < numbers.length; i++) {
    
    if (numbers[i] === 5){
        console.log("Found");
        found = true;
        break; // terminate the loop immediately
    }
}
if (found === false) {
    console.log("Number 5 not found"); // prints whether the number 5 was found or not
}


// * Write a loop that stops execution when the number 5 is detected, leveraging a suitable JavaScript method to
// achieve this condition.
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 5) {
        console.log("Found");
        break; // terminate the loop immediately
    }
}
