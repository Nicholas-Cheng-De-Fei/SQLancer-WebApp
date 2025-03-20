import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import * as user from "chart.js/helpers";

// Functions which involves firestore database

// Add a new user and its role
export async function addUserRoles(user) {
    await setDoc(doc(db, "users", user.uid), user);
};

// Upload the bug report to firestore
export async function addBugReport(uid, username, data) {
    data.uid = uid;
    data.username = username;
    data.comments = [];

    // Replace all slashes with dashes because firestore detects slashes as paths
    const reportPrimaryKey = uid + "_" + data.start_date_time.replaceAll("/", "-");

    const docRef = doc(db, "bugs", data.dbms,
        "reports", reportPrimaryKey);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        await setDoc(docRef, data);
        return `${reportPrimaryKey} was uploaded successfully!`;
    } else {
        return `${reportPrimaryKey} already exists!`;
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
};
