import {collection, doc, getDoc, setDoc, addDoc} from "firebase/firestore";
import {db} from "./firebase";

// Functions which involves firestore database

// Add a new user and its role
export async function addUserRoles(user) {
    await setDoc(doc(db, "users", user.uid), user);
}

// Upload the bug report to firestore
export async function addBugReport(uid, username, data) {
    data.uid = uid;
    data.username = username;
    data.is_resolve = false;
    data.comments = [];

    const docRef = collection(db, "bugs", data.dbms, "reports");
    const document = await addDoc(docRef, data);
    data.report_id = document.id

    return document;
}

export async function retrieveBugReport(dbms, report_id) {
    const docRef = doc(db, "bugs", dbms, "reports", report_id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        return null;
    }
}

// Retrieve the document containing the user role
// In fire store the uid will be the document name
export async function retrieveUserRole(user) {
    const docRef = doc(db, "users", user);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        // docSnap.data() will be undefined in this case
        return null;
    }
}
