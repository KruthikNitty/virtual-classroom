import React, { useState } from "react";
import { storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const uploadFile = async () => {
    if (!file) return;
    const fileRef = ref(storage, `docs/${file.name}`);
    await uploadBytes(fileRef, file);
    const downloadURL = await getDownloadURL(fileRef);
    setUrl(downloadURL);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadFile}>Upload</button>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          View File
        </a>
      )}
    </div>
  );
};

export default Upload;
