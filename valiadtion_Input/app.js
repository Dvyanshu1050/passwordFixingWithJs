const username = document.getElementById("input");
const userPassword = document.getElementById("password");
const invalidInput = document.getElementById("userProblem");
const passwordProblem = document.getElementById("passwordProblem");
const btn = document.getElementById("btn");
const toggle = document.getElementById("toggle");


toggle.addEventListener("click", () => {
  if (userPassword.type === "password") {
    userPassword.type = "text";
  } else {
    userPassword.type = "password";
  }
});
btn.addEventListener("click", (e) => {
  e.preventDefault(); 
let hasError = false;

 
if (username.value.length < 4 || username.value.length > 15) {
    invalidInput.style.display = "block";
    hasError = true;
  } else {
    invalidInput.style.display = "none";
  }








  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d@#$%&*?]{8,}$/;

  if (!passwordRegex.test(userPassword.value)) {
    passwordProblem.style.display = "block";
    hasError = true;
  } else {
    passwordProblem.style.display = "none";
  }





  
 
  if (!hasError) {
    alert("Form submitted successfully ✅");
       username.value = "";
    userPassword.value = "";
  }
});
