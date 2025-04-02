import {
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  collectionGroup,
  updateDoc,
  collection,
} from "firebase/firestore";
import { db } from "./firebase";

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
  //data.ai_analysis = "PLACEHOLDER TILL WE HAVE THE API KEY"

  if (data.bugs && Array.isArray(data.bugs)) {
    data.bugs = data.bugs.map(bug => ({
      ...bug,
      ai_analysis: "PLACEHOLDER TILL WE HAVE THE API KEY"
    }));
  }

  const docRef = collection(db, "bugs", data.dbms, "reports");
  const document = await addDoc(docRef, data);
  data.docId = document.id;

  return document;
}

// Retrieve the document containing the user role
// In firestore the uid will be the document name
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

// Retrieve all global bug reports
export async function retrieveGlobalBugReports() {
  // Array to store all reports
  const reports = [];

  // Fetch all online reports
  const querySnapshot = await getDocs(collectionGroup(db, "reports"));

  querySnapshot.forEach((doc) => {
    const report = doc.data();
    report.docId = doc.id;
    reports.push(report);
  });

  return reports;
}

// Fetch a specific bug report
export async function retrieveBugReport(DBMS, docID) {
  // Fetch the report
  const docRef = doc(db, "bugs", DBMS, "reports", docID);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const report = docSnap.data();
    report.docId = docSnap.id;
    return report;
  } else {
    // docSnap.data() will be undefined in this case
    return null;
  }
}

// Update a specific bug report
export async function updateReportStatus(DBMS, docID, newStatus) {
  // Fetch the report
  const docRef = doc(db, "bugs", DBMS, "reports", docID);
  await updateDoc(docRef, {
    is_resolve: newStatus,
  });
}

// Add comments a specific bug report
export async function addCommentToReport(DBMS, docID, comments) {
  // Fetch the report
  const docRef = doc(db, "bugs", DBMS, "reports", docID);
  await updateDoc(docRef, {
    comments: comments,
  });
}
// Add correct comments a specific bug report
export async function addCorrectComment(DBMS, docID, index) {
  // Fetch the report
  const docRef = doc(db, "bugs", DBMS, "reports", docID);
  await updateDoc(docRef, { correct_comment: index });
}
