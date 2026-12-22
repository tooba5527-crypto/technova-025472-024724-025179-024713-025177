// Extra features: dark mode + live clock + current year
document.getElementById("darkBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

document.getElementById("year").textContent = new Date().getFullYear();

setInterval(function() {
  document.getElementById("clock").textContent = "Time: " + new Date().toLocaleTimeString();
}, 1000);

// Form validation - no reload
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if (name === "") {
    msg.textContent = "Error: Name cannot be empty!";
    msg.style.color = "red";
  } else if (!email.includes("@") || !email.includes(".")) {
    msg.textContent = "Error: Please enter a valid email with @ and .";
    msg.style.color = "red";
  } else if (message.length < 10) {
    msg.textContent = "Error: Message must be at least 10 characters!";
    msg.style.color = "red";
  } else {
    msg.textContent = "Success! Your message has been sent.";
    msg.style.color = "green";
  }
});