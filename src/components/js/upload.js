// upload.js
import { storage } from "../../firebase.js";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-storage.js";

window.uploadFile = async function () {
  const file = document.getElementById("fileInput").files[0];
  const fileRef = ref(storage, `docs/${file.name}`);
  await uploadBytes(fileRef, file);
  const url = await getDownloadURL(fileRef);
  document.getElementById(
    "preview"
  ).innerHTML = `<a href="${url}" target="_blank">${file.name}</a>`;
};
