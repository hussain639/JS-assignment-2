console.log("TASK no ; 1")

// =======================================================
//  TASK 1: Temperature Categorization (If–Else–If)
//  Ask user for temperature and print category.
// =======================================================
var temp = +(prompt("Enter temperature in Celsius:"));

if (temp > 40) {
    console.log("Extremely Hot");
} else if (temp >= 31) {
    console.log("Hot");
} else if (temp >= 21) {
    console.log("Warm");
} else if (temp >= 11) {
    console.log("Cool");
} else {
    console.log("Cold");
}


console.log("TASK no ; 2")

// =======================================================
//  TASK 2: Days in Month (Switch–Case)
//  User enters month number → print days.
// =======================================================
var month = +(prompt("Enter month number (1–12):"));
switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("31 days");
        break;
    case 4: case 6: case 9: case 11:
        console.log("30 days");
        break;
    case 2:
        console.log("28 days");
        break;
    default:
        console.log("Invalid month number");
}


console.log("TASK no ; 3")

// =======================================================
//  TASK 3: Sequential Count (For Loop)
//  Print numbers 1 to 20.
// =======================================================
for (let i = 1; i <= 20; i++) {
    console.log(i);
}


console.log("TASK no ; 4")

// =======================================================
//  TASK 4: Reverse Count Divisible by 3 (While Loop)
//  Count down from n → print only numbers divisible by 3.
// =======================================================
var n = +(prompt("Enter starting number:"));
while (n >= 1) {
    if (n % 3 === 0) {
        console.log(n);
    }
    n--;
}


console.log("TASK no ; 5")

// =======================================================
//  TASK 5: Input Validation Loop (Do–While)
//  Keep asking number until > 50.
// =======================================================
var num;
do {
    num = +(prompt("Enter a number greater than 50:"));
} while (num <= 50);

console.log("You entered:", num);


console.log("TASK no ; 6")

// =======================================================
//  TASK 6: Nested Loops (Even outer → run inner loop)
//  Inner loop runs equal times to the even number.
// =======================================================
for (var i = 1; i <= 10; i++) {
    if (i % 2 === 0) {  
        for (var j = 1; j <= i; j++) {
            console.log(j);
        }
    }
}


console.log("TASK no ; 7")

// =======================================================
//  TASK 7: Fizz Buzz (For Loop)
//  Divisible by 3 → Fizz, by 5 → Buzz, otherwise number.
// =======================================================
for (var i = 1; i <= 15; i++) {
    if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}


console.log("TASK no ; 8")

// =======================================================
//  TASK 8: Variable Update (Score + Bonus)
//  Ask score, add 20 bonus, print both.
// =======================================================
var initialScore = +(prompt("Enter your initial score:"));
var updatedScore = initialScore + 20;
console.log("Initial Score:", initialScore);
console.log("Updated Score:", updatedScore);


console.log("TASK no ; 9")

// =======================================================
//  TASK 9: String Concatenation (+= Operator)
//  Add last-name text to first name.
// =======================================================
var firstName = prompt("Enter your first name:");
var originalName = firstName;  
firstName += " Hussain";
console.log("Original Name:", originalName);
console.log("Updated Name:", firstName);


console.log("TASK no ; 10")

// =======================================================
//  TASK 10: Price Calculation (10% Discount)
//  Apply discount and print both prices.
// =======================================================
var originalPrice = +(prompt("Enter product price:"));
var finalPrice = originalPrice - (originalPrice * 0.10);
console.log("Original Price:", originalPrice);
console.log("Discounted Price:", finalPrice);


console.log("TASK no ; 11")

// =======================================================
//  TASK 11: Array Creation & Iteration
//  Ask 5 items → push into array → print.
// =======================================================
var items = [];
for (var i = 1; i <= 5; i++) {
    var item = prompt("Enter item " + i + ":");
    items.push(item);
}

console.log("Final Items:");
for (let i = 0; i < items.length; i++) {
    console.log(items[i]);
}


console.log("TASK no ; 12")

// =======================================================
//  TASK 12: Index-Based Array Modification
//  Update index 1 and 3.
// =======================================================
var nums = [5, 10, 15, 20, 25];
nums[1] = 100;  // new value
nums[3] = 200;  // new value
console.log("Updated Array:", nums);


console.log("TASK no ; 13")

// =======================================================
//  TASK 13: Bulk Array Transformation
//  Multiply all elements by 2.
// =======================================================
var arr = [1, 2, 3, 4, 5];
for (var i = 0; i < arr.length; i++) {
    arr[i] = arr[i] * 2;
}
console.log("Doubled Array:", arr);


console.log("TASK no ; 14")

// =======================================================
//  TASK 14: Array Merging using For + Push
//  Merge two arrays into a new one.
// =======================================================
var a1 = [1, 2, 3];
var a2 = [4, 5, 6];
var merged = [];

for (var i = 0; i < a1.length; i++) {
    merged.push(a1[i]);
}
for (var i = 0; i < a2.length; i++) {
    merged.push(a2[i]);
}

console.log("Merged Array:", merged);


console.log("TASK no ; 15")

// =======================================================
//  TASK 15: Conditional Update (Divisible by 10 → add 5)
//  Update and print final array.
// =======================================================
var arr2 = [10, 15, 20, 25, 30];
for (var i = 0; i < arr2.length; i++) {
    if (arr2[i] % 10 === 0) {
        arr2[i] += 5;
    }
}
console.log("Updated Array:", arr2);