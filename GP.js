const passwordBox = document.getElementById("Password");
const length = 8;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbols = "!@#$%&";

const allChars = upperCase + lowerCase + number + symbols;

function createPassword(){
    let Password = "";

    while(length > Password.length){
        Password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    passwordBox.value = Password;

}

function copyPassword(){
    // passwordBox.select();
    navigator.clipboard.writeText(passwordBox.value)
        .then(() => alert("Password Copied!"))
        .catch(err => alert("Failed to copy"));
}