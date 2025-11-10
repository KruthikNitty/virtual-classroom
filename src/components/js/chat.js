// chat.js
import { db } from "../../firebase.js";
import {
  collection,
  addDoc,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

const msgRef = collection(db, "messages");

onSnapshot(msgRef, (snapshot) => {
  const messages = snapshot.docs.map((doc) => doc.data().text);
  document.getElementById("messages").innerHTML = messages
    .map((m) => `<p>${m}</p>`)
    .join("");
});

window.sendMessage = async function () {
  const text = document.getElementById("msgInput").value;
  await addDoc(msgRef, { text, timestamp: Date.now() });
  document.getElementById("msgInput").value = "";
};
