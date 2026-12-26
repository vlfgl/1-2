import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc,
  query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const reviewsRef = collection(db, "reviews");

export async function getReviews() {
  const q = query(reviewsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getReview(id) {
  const snapshot = await getDoc(doc(db, "reviews", id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function addReview(review) {
  await addDoc(reviewsRef, { ...review, createdAt: serverTimestamp() });
}

export async function updateReview(id, data) {
  await updateDoc(doc(db, "reviews", id), data);
}

export async function deleteReview(id) {
  await deleteDoc(doc(db, "reviews", id));
}