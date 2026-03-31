import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";

function userDoc(uid) {
  return doc(db, "users", uid);
}

export async function loadUserData(uid) {
  const snap = await getDoc(userDoc(uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveProfile(uid, profile) {
  await setDoc(userDoc(uid), { profile }, { merge: true });
}

export async function saveCompleted(uid, completed) {
  await setDoc(userDoc(uid), { completed }, { merge: true });
}

export async function saveWeightLog(uid, weightLog) {
  await setDoc(userDoc(uid), { weightLog }, { merge: true });
}
