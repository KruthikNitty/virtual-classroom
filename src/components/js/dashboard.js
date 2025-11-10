// dashboard.js
import { db } from "../../firebase.js";
import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

window.onload = async function () {
  const snap = await getDocs(collection(db, "participation"));
  const labels = [],
    counts = [];
  snap.forEach((doc) => {
    labels.push(doc.id);
    counts.push(doc.data().count);
  });

  new Chart(document.getElementById("participationChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Participation",
          data: counts,
          backgroundColor: "rgba(54, 162, 235, 0.6)",
        },
      ],
    },
  });
};
