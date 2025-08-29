function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  if(username === "dhrumil" && password === "12345") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("portfolio").style.display = "block";
  } else {
    errorMsg.textContent = "❌ Invalid Username or Password!";
  }
}

function logout() {
  document.getElementById("portfolio").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("errorMsg").textContent = "";
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("msgStatus").textContent = "✅ Message sent successfully!";
  this.reset();
});
