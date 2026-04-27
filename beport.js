
     function menuIcon() {
     let menu = document.getElementById("menu");
     if (menu.style.display === "block") {
      menu.style.display = "none";
     } else {
      menu.style.display = "block";
     }
    }
 (function () {
  emailjs.init("_zjWCQSgtWkspyWWe");
})();
const form = document.getElementById("contact-form")
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = this.user_name.value.trim();
  const email = this.user_email.value.trim();
  const message = this.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (name === "") {
    alert("Please enter your name");
    return;
}
  if (email === "") {
    alert("Please enter your email");
    return;
  }

  if (!email.includes("@")) {
    alert("Email must contain @ symbol");
    return;
  }
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address (example: name@gmail.com)");
    return;
  }
  if (message === "") {
    alert("Please enter your message");
    return;
  }

  if (message.length < 10) {
    alert("Message must be at least 10 characters");
    return;
  }
  emailjs.sendForm("service_3a46bqr", "template_7833qnn", this)
    .then(() => {
      alert("Message sent successfully!");
      this.reset();
    })
    .catch((error) => {
      alert("Failed to send message: " + JSON.stringify(error));
    });
});
