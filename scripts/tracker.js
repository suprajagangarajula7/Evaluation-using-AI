import { saveTimeEntry, getTimeEntries, deleteEntry } from "./firebase.js";


const user = JSON.parse(localStorage.getItem("user"));
if (!user) location.href = "signup.html";


const taskInput = document.getElementById("task");
const timeInput = document.getElementById("time");
const historyDiv = document.getElementById("history");


// Add Entry
document.getElementById("addBtn").addEventListener("click", () => {
const data = {
task: taskInput.value,
minutes: Number(timeInput.value),
createdAt: Date.now(),
};


saveTimeEntry(user.email, data);
taskInput.value = "";
timeInput.value = "";
});


// Load Entries
getTimeEntries(user.email, (entries) => {
historyDiv.innerHTML = "";
if (!entries) return;


Object.entries(entries).forEach(([id, item]) => {
const el = document.createElement("div");
el.className = "entry";
el.innerHTML = `
<p><b>${item.task}</b> — ${item.minutes} min</p>
<button data-id="${id}" class="deleteBtn">Delete</button>
`;
historyDiv.appendChild(el);
});


// Delete handler
document.querySelectorAll(".deleteBtn").forEach((btn) => {
btn.onclick = () => deleteEntry(user.email, btn.dataset.id);
});
});