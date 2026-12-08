

const form = document.getElementById("addForm");
const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const eventName = document.getElementById("eventName").value;

  if (name.length < 2) {
    showMessage("Please enter a name with at least 2 letters.", "error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showMessage("Please enter a valid email, like name@example.com.", "error");
    return;
  }

  if (eventName === "") {
    showMessage("Please choose an event.", "error");
    return;
  }

  volunteers.push({ name: name, email: email, event: eventName, status: "Pending" });
  save();

  showMessage(name + " was added to " + eventName + "!", "success");
  form.reset(); 
});
