const passwordBox = document.getElementById("password");
const btn = document.getElementById("btn");
const img = document.querySelector("img");
const lenght = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*()_+~|}{[]></-=";

// const allChars = upperCase + lowerCase + number + symbol;

// function createPassword() {
//   let password = "";
//   password += upperCase[Math.floor(Math.random() * upperCase.length)];
//   password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
//   password += number[Math.floor(Math.random() * number.length)];
//   password += symbol[Math.floor(Math.random() * symbol.length)];

//   while (lenght > password.length) {
//     password += allChars[Math.floor(Math.random() * allChars.length)];
//   }

//   passwordBox.value = password;
// }

// function copypassword() {
//   passwordBox.select();
//   document.execCommand("copy");
// }

// img.addEventListener("click", () => {
//   copypassword();
// });

// btn.addEventListener("click", () => {
//   createPassword();
// });

const allChars = upperCase + lowerCase + number + symbol;

function createPassword() {
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];

  while (lenght > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  passwordBox.value = password;
}

btn.addEventListener("click", () => {
  createPassword();
});

img.addEventListener("click", () => {
  passwordBox.select();
  document.execCommand("copy");
});
