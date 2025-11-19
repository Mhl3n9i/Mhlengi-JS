const out = document.getElementById("output");

function print(text) {
    console.log(text);        
    out.innerHTML += text + "\n";  
}

// Control Flow & Conditional
let score = 85; 
let grade;

switch (true) {
    case (score >= 90 && score <= 100):
        grade = "A";
        break;
    case (score >= 80 && score <= 89):
        grade = "B";
        break;
    case (score >= 70 && score <= 79):
        grade = "C";
        break;
    case (score >= 60 && score <= 69):
        grade = "D";
        break;
    default:
        grade = "F";
}

print("Grade: " + grade);

// Ternary operator for pass/fail
let passStatus = score >= 60 ? "Passed" : "Failed";
print("Status: " + passStatus);


//Type Conversion, Truthy & Falsy

let strValue = "25";
let numberValue = Number(strValue);

print("Converted Number: " + numberValue);

let values = [0, "", "hello", null, undefined, NaN];

values.forEach(value => {
    if (value) {
        print(value + " → Truthy");
    } else {
        print(value + " → Falsy");
    }
});


//Functions & Logical Operators

function greetingBot(name, isMorning) {
    return isMorning ? `Good morning, ${name}!` : `Hello, ${name}!`;
}

// Testing function
print(greetingBot("Alice", true));
print(greetingBot("Bob", false));
print(greetingBot("Chris", 10 > 5));


//Objects & Methods
const post = {
    username: "coder123",
    caption: "Learning JavaScript is fun!",
    likes: 10,
    comments: ["Great!", "Nice work!", "Keep going!"],

    addLike() {
        this.likes += 1;
    }
};


post.addLike();
print("Updated Likes: " + post.likes);

// Destructuring
const { username, caption } = post;
print("Username: " + username);
print("Caption: " + caption);


// Merge arrays
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];

let mergedArray = [...array1, ...array2];
print("Merged Array: " + mergedArray);

// Pattern printing
print("\nPattern:");
for (let i = 1; i <= 5; i++) {
    let spaces = "   ".repeat(5 - i);
    let stars = "*   ".repeat(i);
    print(spaces + stars);
}

// loop from 10 to 1
print("\nCountdown:");
let num = 10;
while (num >= 1) {
    print(num);
    num--;
}
