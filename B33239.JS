//  Program to determine grade based on marks
// Start of code
// Taking input from user and using conditional statements to determine grade
marks = prompt("Enter marks between 0-100");

if (marks >= 90 && marks <= 100) {
    console.log("A+");
}
else if (marks >= 80 && marks < 90) {
    console.log("A");
}
else if (marks >= 70 && marks <80) {
    console.log("B+");
}
else if (marks >= 60 && marks < 70) {
    console.log("B");
}
else if (marks >= 50 && marks < 60) {
    console.log("C+");
}
else if (marks >= 40 && marks < 50) {
    console.log("C");
}
else if (marks >= 33 && marks < 40) {
    console.log("D");
}
else if (marks >= 0 && marks < 33) {
    console.log("F");
}
else {
    console.log("Invalid input");
}
// End of code


let age = 25;
let isStudent = false;  
let hasID = true;

if (age < 18) { 
    console.log("Minor");
}   
else if (age >= 18 && age < 65) {
    if (isStudent) {
        console.log("Adult Student");
    }
    else if (hasID) {
        console.log("Adult with ID");
    }
    else {
        console.log("Adult without ID");
    }
}   
else {
    console.log("Senior Citizen");
}


function password_generator(length) {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let password = "";  
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
}

const generatedPassword = password_generator(12);
console.log("Generated Password: " + generatedPassword);


function encrypt(message, shift) {
    let encryptedMessage = "";
    for (let i = 0; i < message.length; i++) {
        let char = message[i];
        if (char.match(/[a-z]/i)) {
            let code = message.charCodeAt(i);
            let base = (code >= 65 && code <= 90) ? 65 : 97;
            char = String.fromCharCode(((code - base + shift) % 26) + base);
        }
        encryptedMessage += char;
    }
    return encryptedMessage;
}

const originalMessage = "Hello, World!";
const shiftValue = 3;
const encrypted = encrypt(originalMessage, shiftValue);
console.log("Original Message: " + originalMessage);
console.log("Encrypted Message: " + encrypted);