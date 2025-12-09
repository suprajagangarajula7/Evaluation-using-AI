import { getTimeEntries } from "./firebase.js";


const user = JSON.parse(localStorage.getItem("user"));
if (!user) location.href = "signup.html";


const totalTimeEl = document.getElementById("totalTime");


getTimeEntries(user.email, (entries) => {
if (!entries) return;


let sum = 0;
Object.values(entries).forEach((e) => (sum += e.minutes));


totalTimeEl.innerText = `Total Tracked Time: ${sum} minutes`;
});