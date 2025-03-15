import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

// Add a new user and its role
export async function executeAddUser (collectionName, data) {
    await setDoc(doc(db, collectionName, data.uid), data);
};

export async function executeretrieveDoc (collectionName, data) {

};
