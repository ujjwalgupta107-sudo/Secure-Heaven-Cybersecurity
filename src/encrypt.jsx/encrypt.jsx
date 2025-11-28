import { auth } from "../firebase/firebase";
import { useEffect } from "react";

useEffect(() => {
  const user = auth.currentUser;
  if (!user) {
    window.location.href = "/login";
  }
}, []);


import { useState } from "react";
import { caesarEncrypt, caesarDecrypt } from "../utils/crypto";
import { saveHistory } from "../utils/history";

export default function EncryptPage() {
  const [text, setText] = useState("");
  const [key, setKey] = useState(1);
  const [result, setResult] = useState("");

  const handleEncrypt = async () => {
    const output = caesarEncrypt(text, Number(key));
    setResult(output);

    await saveHistory("encrypt", text, output);
  };

  const handleDecrypt = async () => {
    const output = caesarDecrypt(text, Number(key));
    setResult(output);

    await saveHistory("decrypt", text, output);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Cryptography Tool</h1>

      <textarea
        placeholder="Enter text"
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", height: 100 }}
      />

      <input
        type="number"
        placeholder="Key"
        onChange={(e) => setKey(e.target.value)}
      />

      <button onClick={handleEncrypt}>Encrypt</button>
      <button onClick={handleDecrypt}>Decrypt</button>

      <h2>Output:</h2>
      <textarea
        readOnly
        value={result}
        style={{ width: "100%", height: 100 }}
      />
    </div>
  );
}
