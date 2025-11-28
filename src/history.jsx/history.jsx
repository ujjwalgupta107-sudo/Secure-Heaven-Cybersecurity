import { auth } from "../firebase/firebase";
import { useEffect } from "react";

useEffect(() => {
  const user = auth.currentUser;
  if (!user) {
    window.location.href = "/login";
  }
}, []);


import { useEffect, useState } from "react";
import { auth, db } from "../firebase/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";

export default function History() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "history"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());
      setItems(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Your Encryption History</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index} style={{ marginBottom: 20 }}>
            <p><b>Type:</b> {item.type}</p>
            <p><b>Input:</b> {item.input}</p>
            <p><b>Output:</b> {item.output}</p>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}
