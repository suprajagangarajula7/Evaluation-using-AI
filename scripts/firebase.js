// Firebase Config
import { initializeApp } from "https://time-tracker-using-ai-default-rtdb.europe-west1.firebasedatabase.app/https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, set, onValue, remove, update } from "https://time-tracker-using-ai-default-rtdb.europe-west1.firebasedatabase.app/";


const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_AUTH_DOMAIN",
databaseURL: "YOUR_REALTIME_DB_URL",
projectId: "YOUR_PROJECT_ID",
storageBucket: "YOUR_STORAGE_BUCKET",
messagingSenderId: "YOUR_SENDER_ID",
appId: "YOUR_APP_ID",
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);


// Save user
export function saveUser(user) {
return set(ref(db, `users/${user.email.replace(/\./g, "_")}`), user);
}


// Validate user
export function getUser(email, callback) {
onValue(ref(db, `users/${email.replace(/\./g, "_")}`), (snapshot) => {
callback(snapshot.val());
});
}


// Save time entry
export function saveTimeEntry(uid, data) {
const timeRef = push(ref(db, `tracker/${uid}`));
return set(timeRef, data);
}


// Read entries
export function getTimeEntries(uid, callback) {
onValue(ref(db, `tracker/${uid}`), (snap) => {
callback(snap.val());
});
}


// Update Entry
export function updateEntry(uid, entryId, data) {
return update(ref(db, `tracker/${uid}/${entryId}`), data);
}


// Delete Entry
export function deleteEntry(uid, entryId) {
return remove(ref(db, `tracker/${uid}/${entryId}`));
}