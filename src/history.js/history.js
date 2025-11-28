import { db, auth } from "../firebase/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export const saveHistory = async (type, input, output) => {
  const user = auth.currentUser;
  if (!user) return;

  await addDoc(collection(db, "history"), {
    uid: user.uid,
    type,
    input,
    output,
    createdAt: serverTimestamp(),
  });
};
