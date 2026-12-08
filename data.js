
const sampleVolunteers = [
  { name: "Aarav Nair",   email: "aarav@example.com",  event: "Food Drive",      status: "Confirmed" },
  { name: "Meera Pillai", email: "meera@example.com",  event: "Orientation Day", status: "Pending" },
  { name: "Rohan Singh",  email: "rohan@example.com",  event: "Tech Workshop",   status: "Completed" },
  { name: "Anika Sharma", email: "anika@example.com",  event: "Charity Run",     status: "Confirmed" },
  { name: "Joel Thomas",  email: "joel@example.com",   event: "Food Drive",      status: "Pending" },
  { name: "Fatima Khan",  email: "fatima@example.com", event: "Tech Workshop",   status: "Completed" }
];

let volunteers = JSON.parse(localStorage.getItem("volunteers")) || sampleVolunteers;

function save() {
  localStorage.setItem("volunteers", JSON.stringify(volunteers));
}
