const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "1234") {
    message.style.color = "#90ee90";
    message.innerText = "Login Successful!";
  } else {
    message.style.color = "#ff8080";
    message.innerText = "Invalid Username or Password!";
  }
});
